'use client';

import { useState, useEffect } from 'react';
import { SimulatorConfig, CATEGORY_COLORS } from '@/types/simulator';
import { getTopScore } from '@/utils/storage';
import { playButtonHover, playInsertCoin } from '@/utils/sounds';

interface SimulatorCardProps {
  config: SimulatorConfig;
  onLaunch: (id: string) => void;
}

export default function SimulatorCard({ config, onLaunch }: SimulatorCardProps) {
  const [highScore, setHighScore] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setHighScore(getTopScore(config.id));
  }, [config.id]);

  const categoryColor = CATEGORY_COLORS[config.category];

  const difficultyColors = {
    easy: '#00ff00',
    medium: '#ffff00',
    hard: '#ff0000',
  };

  return (
    <div
      style={{
        background: '#1a1a2e',
        border: `4px solid ${isHovered ? '#00ff00' : '#16213e'}`,
        padding: '1rem',
        transition: 'all 0.2s',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isHovered ? `0 0 20px ${categoryColor}40` : 'none',
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        playButtonHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail placeholder */}
      <div style={{
        width: '100%',
        aspectRatio: '16/9',
        background: '#0a0a0a',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid #333',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Pixel art placeholder pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            linear-gradient(45deg, #111 25%, transparent 25%),
            linear-gradient(-45deg, #111 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #111 75%),
            linear-gradient(-45deg, transparent 75%, #111 75%)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
          opacity: 0.3,
        }} />
        <span style={{
          fontSize: '0.5rem',
          color: categoryColor,
          textShadow: `0 0 10px ${categoryColor}`,
        }}>
          {config.name.substring(0, 2).toUpperCase()}
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '0.6rem',
        marginBottom: '0.5rem',
        color: '#fff',
      }}>
        {config.name.toUpperCase()}
      </h3>

      {/* Category badge */}
      <div style={{
        display: 'inline-block',
        padding: '0.25rem 0.5rem',
        background: `${categoryColor}20`,
        border: `1px solid ${categoryColor}`,
        fontSize: '0.4rem',
        color: categoryColor,
        marginBottom: '0.5rem',
      }}>
        {config.category.toUpperCase().replace('-', ' ')}
      </div>

      {/* Description */}
      <p style={{
        fontSize: '0.4rem',
        color: '#888',
        marginBottom: '1rem',
        lineHeight: '1.6',
        minHeight: '40px',
      }}>
        {config.description}
      </p>

      {/* Stats row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        fontSize: '0.4rem',
      }}>
        <div>
          <span style={{ color: '#ff00ff' }}>DIFFICULTY: </span>
          <span style={{ color: difficultyColors[config.difficulty] }}>
            {config.difficulty.toUpperCase()}
          </span>
        </div>
        <div>
          <span style={{ color: '#ff00ff' }}>MAX: </span>
          <span style={{ color: '#ffff00' }}>{config.maxPoints}</span>
        </div>
      </div>

      {/* High score */}
      <div style={{
        background: '#0a0a0a',
        padding: '0.5rem',
        marginBottom: '1rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '0.4rem', color: '#ff00ff', marginBottom: '0.25rem' }}>
          HI-SCORE
        </div>
        <div style={{
          fontSize: '0.75rem',
          color: '#ffff00',
          textShadow: '0 0 5px #ffff00',
        }}>
          {highScore.toString().padStart(6, '0')}
        </div>
      </div>

      {/* Launch button */}
      <button
        className="arcade-button"
        onClick={() => {
          playInsertCoin();
          onLaunch(config.id);
        }}
        style={{
          width: '100%',
          fontSize: '0.6rem',
          padding: '0.75rem',
        }}
      >
        INSERT COIN
      </button>
    </div>
  );
}
