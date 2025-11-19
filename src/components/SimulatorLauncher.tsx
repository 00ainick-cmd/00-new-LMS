'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { SimulatorConfig, SimulatorMessage, SimulatorState } from '@/types/simulator';
import { saveSession, getSession, createNewSession } from '@/utils/storage';
import { playScore, playCheckpoint, playComplete, playError } from '@/utils/sounds';

interface SimulatorLauncherProps {
  config: SimulatorConfig;
  onStateChange?: (state: SimulatorState) => void;
  onComplete?: (finalScore: number) => void;
  onError?: (error: string) => void;
}

export default function SimulatorLauncher({
  config,
  onStateChange,
  onComplete,
  onError,
}: SimulatorLauncherProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<SimulatorState>(() => {
    const session = getSession(config.id);
    return session?.state || {
      score: 0,
      timeSpent: 0,
      completed: false,
      checkpoints: [],
    };
  });

  // Build content URL (local or GitHub)
  const getContentUrl = useCallback(() => {
    if (config.localPath) {
      return `${config.localPath}/${config.entryFile}`;
    }
    const branch = config.branch || 'main';
    return `https://raw.githubusercontent.com/${config.githubRepo}/${branch}/${config.entryFile}`;
  }, [config]);

  // Handle messages from the iframe
  const handleMessage = useCallback((event: MessageEvent) => {
    // Security: verify origin if needed
    try {
      const message = event.data as SimulatorMessage;

      if (!message || !message.type) return;

      switch (message.type) {
        case 'ready':
          setIsLoading(false);
          break;

        case 'score':
          const newScore = message.payload as number;
          setState(prev => {
            const updated = { ...prev, score: newScore };
            onStateChange?.(updated);
            return updated;
          });
          playScore();
          break;

        case 'checkpoint':
          const checkpoint = message.payload as string;
          setState(prev => {
            const updated = {
              ...prev,
              checkpoints: [...prev.checkpoints, checkpoint],
            };
            onStateChange?.(updated);
            return updated;
          });
          playCheckpoint();
          break;

        case 'complete':
          const finalScore = message.payload as number;
          setState(prev => {
            const updated = { ...prev, completed: true, score: finalScore };
            onStateChange?.(updated);
            return updated;
          });
          playComplete();
          onComplete?.(finalScore);
          break;

        case 'state':
          const customState = message.payload as Partial<SimulatorState>;
          setState(prev => {
            const updated = { ...prev, ...customState };
            onStateChange?.(updated);
            return updated;
          });
          break;

        case 'error':
          const errorMsg = message.payload as string;
          setError(errorMsg);
          playError();
          onError?.(errorMsg);
          break;
      }
    } catch (e) {
      console.error('Error processing simulator message:', e);
    }
  }, [onStateChange, onComplete, onError]);

  // Save session periodically
  useEffect(() => {
    const session = createNewSession(config.id);
    session.state = state;

    const interval = setInterval(() => {
      session.state = state;
      session.state.timeSpent += 5;
      saveSession(session);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.id, state]);

  // Listen for messages from iframe
  useEffect(() => {
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [handleMessage]);

  // Create sandboxed iframe content
  const createSandboxedContent = useCallback(async () => {
    try {
      const url = getContentUrl();
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to load simulator: ${response.status}`);
      }

      const html = await response.text();

      // Inject communication bridge into the HTML
      const bridgeScript = `
        <script>
          // Communication bridge to parent
          window.SimulatorBridge = {
            sendScore: function(score) {
              window.parent.postMessage({ type: 'score', payload: score }, '*');
            },
            sendCheckpoint: function(checkpoint) {
              window.parent.postMessage({ type: 'checkpoint', payload: checkpoint }, '*');
            },
            complete: function(finalScore) {
              window.parent.postMessage({ type: 'complete', payload: finalScore }, '*');
            },
            updateState: function(state) {
              window.parent.postMessage({ type: 'state', payload: state }, '*');
            },
            reportError: function(error) {
              window.parent.postMessage({ type: 'error', payload: error }, '*');
            },
            ready: function() {
              window.parent.postMessage({ type: 'ready', payload: null }, '*');
            }
          };

          // Auto-signal ready when DOM is loaded
          document.addEventListener('DOMContentLoaded', function() {
            setTimeout(function() {
              window.SimulatorBridge.ready();
            }, 100);
          });
        </script>
      `;

      // Insert bridge script before closing head tag or at start of body
      let modifiedHtml = html;
      if (html.includes('</head>')) {
        modifiedHtml = html.replace('</head>', `${bridgeScript}</head>`);
      } else if (html.includes('<body')) {
        modifiedHtml = html.replace(/<body[^>]*>/, `$&${bridgeScript}`);
      } else {
        modifiedHtml = bridgeScript + html;
      }

      return modifiedHtml;
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : 'Unknown error loading simulator';
      setError(errorMsg);
      onError?.(errorMsg);
      return null;
    }
  }, [getContentUrl, onError]);

  // Load and inject content into iframe
  useEffect(() => {
    const loadContent = async () => {
      const content = await createSandboxedContent();
      if (content && iframeRef.current) {
        const blob = new Blob([content], { type: 'text/html' });
        const blobUrl = URL.createObjectURL(blob);
        iframeRef.current.src = blobUrl;

        // Cleanup blob URL after load
        iframeRef.current.onload = () => {
          URL.revokeObjectURL(blobUrl);
        };
      }
    };

    loadContent();
  }, [createSandboxedContent]);

  if (error) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        background: '#1a1a2e',
        color: '#ff0000',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>ERROR</div>
        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{error}</div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#1a1a2e',
          zIndex: 10,
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="blink" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
              LOADING
            </div>
            <div style={{ fontSize: '0.5rem', color: '#ff00ff' }}>
              PLEASE WAIT...
            </div>
          </div>
        </div>
      )}

      <iframe
        ref={iframeRef}
        title={config.name}
        sandbox="allow-scripts allow-same-origin allow-forms"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          background: '#000',
        }}
      />
    </div>
  );
}
