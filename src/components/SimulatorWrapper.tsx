'use client';

import { useState, useEffect, useRef } from 'react';
import { SimulatorConfig, SimulatorState } from '@/types/simulator';
import { saveHighScore, getTopScore, getPlayerName, setPlayerName } from '@/utils/storage';
import { playGameOver, playComplete, playTick, playWarning, playButtonPress } from '@/utils/sounds';
import SimulatorLauncher from './SimulatorLauncher';

interface SimulatorWrapperProps {
  config: SimulatorConfig;
  onExit?: () => void;
}

type GameStatus = 'playing' | 'paused' | 'gameover' | 'victory';

export default function SimulatorWrapper({ config, onExit }: SimulatorWrapperProps) {
  const [status, setStatus] = useState<GameStatus>('playing');
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(config.timeLimit || 300);
  const [playerNameInput, setPlayerNameInput] = useState(getPlayerName());
  const [showScoreSubmit, setShowScoreSubmit] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load high score on mount
  useEffect(() => {
    setHighScore(getTopScore(config.id));
  }, [config.id]);

  // Timer logic
  useEffect(() => {
    if (status === 'playing' && config.timeLimit) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setStatus('gameover');
            playGameOver();
            return 0;
          }
          if (prev <= 10) {
            playWarning();
          } else if (prev <= 30) {
            playTick();
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [status, config.timeLimit]);

  const handleStateChange = (state: SimulatorState) => {
    setScore(state.score);
    if (state.score > highScore) {
      setHighScore(state.score);
    }
  };

  const handleComplete = (finalScore: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setScore(finalScore);
    setStatus('victory');
    playComplete();
    setShowScoreSubmit(true);
  };

  const handleSubmitScore = () => {
    playButtonPress();
    setPlayerName(playerNameInput);
    saveHighScore({
      simulatorId: config.id,
      playerName: playerNameInput.toUpperCase().slice(0, 3),
      score,
      timeSpent: (config.timeLimit || 300) - timeRemaining,
      date: Date.now(),
    });
    setShowScoreSubmit(false);
  };

  const handleRestart = () => {
    playButtonPress();
    setStatus('playing');
    setScore(0);
    setTimeRemaining(config.timeLimit || 300);
    setShowScoreSubmit(false);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#0a0a0a',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Pixel art decorations - top corners */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '60px',
        height: '60px',
        background: 'linear-gradient(135deg, #ff00ff 0%, #ff00ff 50%, transparent 50%)',
        opacity: 0.3,
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '60px',
        height: '60px',
        background: 'linear-gradient(225deg, #00ffff 0%, #00ffff 50%, transparent 50%)',
        opacity: 0.3,
      }} />

      {/* Header with score and timer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        background: '#1a1a2e',
        borderBottom: '4px solid #00ff00',
      }}>
        {/* Score display */}
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.5rem', color: '#ff00ff', marginBottom: '0.25rem' }}>
            SCORE
          </div>
          <div style={{
            fontSize: '1.25rem',
            color: '#00ff00',
            textShadow: '0 0 10px #00ff00',
          }}>
            {score.toString().padStart(6, '0')}
          </div>
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '0.75rem',
            color: '#ffff00',
            textShadow: '0 0 10px #ffff00',
          }}>
            {config.name.toUpperCase()}
          </div>
        </div>

        {/* Timer display */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.5rem', color: '#ff00ff', marginBottom: '0.25rem' }}>
            TIME
          </div>
          <div style={{
            fontSize: '1.25rem',
            color: timeRemaining <= 30 ? '#ff0000' : '#00ff00',
            textShadow: `0 0 10px ${timeRemaining <= 30 ? '#ff0000' : '#00ff00'}`,
            animation: timeRemaining <= 10 ? 'blink 0.5s infinite' : 'none',
          }}>
            {formatTime(timeRemaining)}
          </div>
        </div>
      </div>

      {/* High score bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '0.5rem',
        background: '#16213e',
        fontSize: '0.5rem',
      }}>
        <span style={{ color: '#ff00ff' }}>HI-SCORE: </span>
        <span style={{ color: '#ffff00', marginLeft: '0.5rem' }}>
          {highScore.toString().padStart(6, '0')}
        </span>
      </div>

      {/* Main simulator area with frame */}
      <div style={{
        flex: 1,
        margin: '1rem 2rem',
        position: 'relative',
      }}>
        {/* Pixel art frame */}
        <div style={{
          position: 'absolute',
          top: '-8px',
          left: '-8px',
          right: '-8px',
          bottom: '-8px',
          border: '4px solid #00ff00',
          boxShadow: '0 0 0 4px #0a0a0a, 0 0 0 8px #ff00ff, 0 0 20px #00ff00',
          pointerEvents: 'none',
        }} />

        {/* Corner decorations */}
        {[
          { top: '-12px', left: '-12px' },
          { top: '-12px', right: '-12px' },
          { bottom: '-12px', left: '-12px' },
          { bottom: '-12px', right: '-12px' },
        ].map((pos, i) => (
          <div key={i} style={{
            position: 'absolute',
            ...pos,
            width: '20px',
            height: '20px',
            background: '#ffff00',
            boxShadow: '0 0 10px #ffff00',
          }} />
        ))}

        {/* Simulator content */}
        <div style={{
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <SimulatorLauncher
            config={config}
            onStateChange={handleStateChange}
            onComplete={handleComplete}
          />
        </div>
      </div>

      {/* Bottom controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        background: '#1a1a2e',
        borderTop: '4px solid #00ff00',
      }}>
        <button
          className="arcade-button"
          onClick={() => {
            playButtonPress();
            onExit?.();
          }}
          style={{ fontSize: '0.5rem' }}
        >
          EXIT
        </button>

        <div style={{ fontSize: '0.4rem', color: '#666' }}>
          MAX POINTS: {config.maxPoints}
        </div>

        <button
          className="arcade-button"
          onClick={handleRestart}
          style={{ fontSize: '0.5rem' }}
        >
          RESTART
        </button>
      </div>

      {/* Game Over overlay */}
      {status === 'gameover' && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }}>
          <div style={{
            fontSize: '3rem',
            color: '#ff0000',
            textShadow: '0 0 20px #ff0000, 0 0 40px #ff0000',
            marginBottom: '2rem',
            animation: 'blink 1s infinite',
          }}>
            GAME OVER
          </div>
          <div style={{ fontSize: '1rem', marginBottom: '1rem' }}>
            FINAL SCORE
          </div>
          <div style={{
            fontSize: '2rem',
            color: '#ffff00',
            textShadow: '0 0 10px #ffff00',
            marginBottom: '2rem',
          }}>
            {score.toString().padStart(6, '0')}
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="arcade-button" onClick={handleRestart}>
              CONTINUE?
            </button>
            <button className="arcade-button" onClick={() => {
              playButtonPress();
              onExit?.();
            }}>
              EXIT
            </button>
          </div>
        </div>
      )}

      {/* Victory overlay */}
      {status === 'victory' && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }}>
          <div style={{
            fontSize: '3rem',
            color: '#00ff00',
            textShadow: '0 0 20px #00ff00, 0 0 40px #00ff00',
            marginBottom: '2rem',
          }}>
            YOU WIN!
          </div>
          <div style={{ fontSize: '1rem', marginBottom: '1rem' }}>
            FINAL SCORE
          </div>
          <div style={{
            fontSize: '2rem',
            color: '#ffff00',
            textShadow: '0 0 10px #ffff00',
            marginBottom: '2rem',
          }}>
            {score.toString().padStart(6, '0')}
          </div>

          {showScoreSubmit && (
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', marginBottom: '1rem', color: '#ff00ff' }}>
                ENTER YOUR INITIALS
              </div>
              <input
                type="text"
                value={playerNameInput}
                onChange={(e) => setPlayerNameInput(e.target.value.toUpperCase().slice(0, 3))}
                maxLength={3}
                style={{
                  background: '#000',
                  border: '2px solid #00ff00',
                  color: '#00ff00',
                  fontSize: '1.5rem',
                  width: '100px',
                  textAlign: 'center',
                  padding: '0.5rem',
                  fontFamily: 'inherit',
                  marginBottom: '1rem',
                }}
              />
              <br />
              <button className="arcade-button" onClick={handleSubmitScore}>
                SUBMIT SCORE
              </button>
            </div>
          )}

          {!showScoreSubmit && (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="arcade-button" onClick={handleRestart}>
                PLAY AGAIN
              </button>
              <button className="arcade-button" onClick={() => {
                playButtonPress();
                onExit?.();
              }}>
                EXIT
              </button>
            </div>
          )}
        </div>
      )}

      {/* Scanlines effect */}
      <div className="scanlines" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
      }} />
    </div>
  );
}
