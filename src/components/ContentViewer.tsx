'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import MarkdownRenderer from './MarkdownRenderer';

interface ContentData {
  id: string;
  category: string;
  module: string;
  title: string;
  description?: string;
  content: string;
  order: number;
}

interface Navigation {
  prev?: { category: string; module: string; title: string };
  next?: { category: string; module: string; title: string };
}

interface ContentViewerProps {
  content: ContentData;
  navigation: Navigation;
}

export default function ContentViewer({ content, navigation }: ContentViewerProps) {
  const [isTerminalTheme, setIsTerminalTheme] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [showCompleted, setShowCompleted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef<number>(Date.now());
  const lastSaveRef = useRef<number>(0);

  // Calculate estimated reading time (words per minute)
  const wordCount = content.content.split(/\s+/).length;
  const estimatedReadingTime = Math.ceil(wordCount / 200); // 200 WPM average

  // Track scroll position
  const handleScroll = useCallback(() => {
    if (!contentRef.current) return;

    const element = contentRef.current;
    const scrollTop = window.scrollY - element.offsetTop;
    const scrollHeight = element.scrollHeight - window.innerHeight;
    const progress = Math.max(0, Math.min(100, (scrollTop / scrollHeight) * 100));

    setScrollProgress(progress);

    // Check if completed (90% scrolled)
    if (progress >= 90 && !showCompleted) {
      setShowCompleted(true);
    }
  }, [showCompleted]);

  // Track reading time
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setReadingTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-save progress
  useEffect(() => {
    const saveProgress = async () => {
      const now = Date.now();
      // Save every 10 seconds
      if (now - lastSaveRef.current < 10000) return;
      lastSaveRef.current = now;

      try {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contentId: content.id,
            scrollPosition: scrollProgress,
            readingTime,
            completed: showCompleted,
          }),
        });
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
    };

    saveProgress();
  }, [content.id, scrollProgress, readingTime, showCompleted]);

  // Listen for scroll events
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Save progress on unmount
  useEffect(() => {
    return () => {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentId: content.id,
          scrollPosition: scrollProgress,
          readingTime,
          completed: showCompleted,
        }),
      }).catch(console.error);
    };
  }, [content.id, scrollProgress, readingTime, showCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={isTerminalTheme ? 'terminal-theme min-h-screen' : 'min-h-screen bg-white dark:bg-gray-900'}>
      {/* Terminal effects */}
      {isTerminalTheme && (
        <>
          <div className="scanline" />
          <div className="crt-curve" />
        </>
      )}

      {/* Reading progress bar */}
      <div
        className="reading-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header className={`sticky top-0 z-40 ${
        isTerminalTheme
          ? 'bg-terminal-bg/95 border-b border-phosphor-green'
          : 'bg-white/95 dark:bg-gray-900/95 border-b border-gray-200 dark:border-gray-700'
      } backdrop-blur-sm`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/training"
                className={`${
                  isTerminalTheme
                    ? 'text-phosphor-green hover:text-phosphor-glow'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                &larr; Back to Training
              </Link>
              <span className={isTerminalTheme ? 'text-phosphor-green/60' : 'text-gray-400'}>/</span>
              <span className={`text-sm ${isTerminalTheme ? 'text-phosphor-green/60' : 'text-gray-500'}`}>
                {content.category}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Reading stats */}
              <div className={`text-sm ${isTerminalTheme ? 'text-phosphor-green/80' : 'text-gray-500 dark:text-gray-400'}`}>
                <span>{formatTime(readingTime)}</span>
                <span className="mx-2">|</span>
                <span>{Math.round(scrollProgress)}% read</span>
                <span className="mx-2">|</span>
                <span>~{estimatedReadingTime} min</span>
              </div>

              {/* Theme toggle */}
              <button
                onClick={() => setIsTerminalTheme(!isTerminalTheme)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  isTerminalTheme
                    ? 'bg-phosphor-green text-terminal-bg hover:bg-phosphor-glow'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {isTerminalTheme ? 'Normal Mode' : 'Terminal Mode'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <article ref={contentRef}>
          <header className="mb-8">
            <h1 className={`text-4xl font-bold mb-4 ${
              isTerminalTheme ? 'text-phosphor-green' : 'text-gray-900 dark:text-white'
            }`}>
              {content.title}
            </h1>
            {content.description && (
              <p className={`text-lg ${
                isTerminalTheme ? 'text-phosphor-green/80' : 'text-gray-600 dark:text-gray-400'
              }`}>
                {content.description}
              </p>
            )}
          </header>

          {/* Markdown content */}
          <div className={`prose-content ${
            isTerminalTheme
              ? 'text-phosphor-green'
              : 'text-gray-800 dark:text-gray-200'
          }`}>
            <MarkdownRenderer content={content.content} isTerminalTheme={isTerminalTheme} />
          </div>

          {/* Completion indicator */}
          {showCompleted && (
            <div className={`mt-8 p-4 rounded-lg text-center ${
              isTerminalTheme
                ? 'bg-terminal-dim border border-phosphor-green'
                : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
            }`}>
              <p className={`font-semibold ${
                isTerminalTheme ? 'text-phosphor-glow' : 'text-green-700 dark:text-green-400'
              }`}>
                Module Completed!
              </p>
              <p className={`text-sm mt-1 ${
                isTerminalTheme ? 'text-phosphor-green/80' : 'text-green-600 dark:text-green-500'
              }`}>
                Reading time: {formatTime(readingTime)}
              </p>
            </div>
          )}
        </article>

        {/* Navigation */}
        <nav className={`mt-12 pt-8 border-t ${
          isTerminalTheme ? 'border-phosphor-green' : 'border-gray-200 dark:border-gray-700'
        }`}>
          <div className="flex justify-between">
            {navigation.prev ? (
              <Link
                href={`/training/${navigation.prev.category}/${navigation.prev.module}`}
                className={`group flex flex-col ${
                  isTerminalTheme
                    ? 'text-phosphor-green hover:text-phosphor-glow'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                <span className="text-sm">&larr; Previous</span>
                <span className="font-medium">{navigation.prev.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {navigation.next ? (
              <Link
                href={`/training/${navigation.next.category}/${navigation.next.module}`}
                className={`group flex flex-col text-right ${
                  isTerminalTheme
                    ? 'text-phosphor-green hover:text-phosphor-glow'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                <span className="text-sm">Next &rarr;</span>
                <span className="font-medium">{navigation.next.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </nav>
      </main>
    </div>
  );
}
