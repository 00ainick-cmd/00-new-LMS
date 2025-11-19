'use client';

interface PixelDecorationsProps {
  variant?: 'corners' | 'border' | 'stars';
}

export default function PixelDecorations({ variant = 'corners' }: PixelDecorationsProps) {
  if (variant === 'corners') {
    return (
      <>
        {/* Top left corner decoration */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#00ff00' }} />
            <div style={{ width: '8px', height: '8px', background: '#00ff00' }} />
            <div style={{ width: '8px', height: '8px', background: '#00ff00' }} />
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#00ff00' }} />
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#00ff00' }} />
          </div>
        </div>

        {/* Top right corner decoration */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          alignItems: 'flex-end',
        }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#ff00ff' }} />
            <div style={{ width: '8px', height: '8px', background: '#ff00ff' }} />
            <div style={{ width: '8px', height: '8px', background: '#ff00ff' }} />
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#ff00ff' }} />
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: '#ff00ff' }} />
          </div>
        </div>

        {/* Bottom decorations */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '20px',
        }}>
          <div style={{ width: '4px', height: '4px', background: '#ffff00' }} />
          <div style={{ width: '4px', height: '4px', background: '#ffff00' }} />
          <div style={{ width: '4px', height: '4px', background: '#ffff00' }} />
        </div>
      </>
    );
  }

  if (variant === 'stars') {
    return (
      <>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '2px',
              height: '2px',
              background: '#fff',
              opacity: Math.random() * 0.5 + 0.2,
              animation: `blink ${Math.random() * 2 + 1}s infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </>
    );
  }

  return null;
}

// Pixel art icons for different simulator categories
export function PixelIcon({ type }: { type: 'circuit' | 'wrench' | 'plane' | 'meter' }) {
  const icons: Record<string, string[][]> = {
    circuit: [
      ['_', 'X', 'X', 'X', '_'],
      ['X', '_', '_', '_', 'X'],
      ['X', 'X', 'X', 'X', 'X'],
      ['X', '_', '_', '_', 'X'],
      ['_', 'X', 'X', 'X', '_'],
    ],
    wrench: [
      ['X', 'X', '_', '_', '_'],
      ['X', 'X', 'X', '_', '_'],
      ['_', 'X', 'X', 'X', '_'],
      ['_', '_', 'X', 'X', 'X'],
      ['_', '_', '_', 'X', 'X'],
    ],
    plane: [
      ['_', '_', 'X', '_', '_'],
      ['_', 'X', 'X', 'X', '_'],
      ['X', 'X', 'X', 'X', 'X'],
      ['_', '_', 'X', '_', '_'],
      ['_', 'X', '_', 'X', '_'],
    ],
    meter: [
      ['X', 'X', 'X', 'X', 'X'],
      ['X', '_', '_', '_', 'X'],
      ['X', '_', 'X', '_', 'X'],
      ['X', '_', 'X', '_', 'X'],
      ['X', 'X', 'X', 'X', 'X'],
    ],
  };

  const grid = icons[type] || icons.circuit;

  return (
    <div style={{ display: 'inline-block' }}>
      {grid.map((row, y) => (
        <div key={y} style={{ display: 'flex' }}>
          {row.map((cell, x) => (
            <div
              key={`${x}-${y}`}
              style={{
                width: '4px',
                height: '4px',
                background: cell === 'X' ? '#00ff00' : 'transparent',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
