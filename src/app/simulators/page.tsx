'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { simulators } from '@/data/simulators';
import { CATEGORY_LABELS, CATEGORY_COLORS, SimulatorCategory } from '@/types/simulator';
import SimulatorCard from '@/components/SimulatorCard';
import { playButtonPress, playButtonHover } from '@/utils/sounds';

export default function SimulatorsGallery() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<SimulatorCategory | 'all'>('all');

  const categories: (SimulatorCategory | 'all')[] = [
    'all',
    'circuit-analysis',
    'troubleshooting',
    'systems',
  ];

  const filteredSimulators = selectedCategory === 'all'
    ? simulators
    : simulators.filter(sim => sim.category === selectedCategory);

  const handleLaunch = (simulatorId: string) => {
    router.push(`/simulators/${simulatorId}`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      padding: '2rem',
      position: 'relative',
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '2rem',
      }}>
        <h1 style={{
          fontSize: '1.5rem',
          marginBottom: '0.5rem',
          textShadow: '0 0 10px #00ff00, 0 0 20px #00ff00',
        }}>
          SIMULATOR ARCADE
        </h1>
        <p style={{
          fontSize: '0.5rem',
          color: '#ff00ff',
        }}>
          SELECT YOUR TRAINING MODULE
        </p>
      </div>

      {/* Category filters */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap',
      }}>
        {categories.map(category => {
          const isSelected = selectedCategory === category;
          const color = category === 'all' ? '#00ff00' : CATEGORY_COLORS[category];
          const label = category === 'all' ? 'ALL' : CATEGORY_LABELS[category];

          return (
            <button
              key={category}
              onClick={() => {
                playButtonPress();
                setSelectedCategory(category);
              }}
              onMouseEnter={() => playButtonHover()}
              style={{
                background: isSelected ? color : 'transparent',
                border: `2px solid ${color}`,
                color: isSelected ? '#0a0a0a' : color,
                padding: '0.5rem 1rem',
                fontSize: '0.5rem',
                fontFamily: 'inherit',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: isSelected ? `0 0 10px ${color}` : 'none',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Simulator count */}
      <div style={{
        textAlign: 'center',
        marginBottom: '1rem',
        fontSize: '0.4rem',
        color: '#888',
      }}>
        {filteredSimulators.length} SIMULATOR{filteredSimulators.length !== 1 ? 'S' : ''} AVAILABLE
      </div>

      {/* Simulator grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {filteredSimulators.map(simulator => (
          <SimulatorCard
            key={simulator.id}
            config={simulator}
            onLaunch={handleLaunch}
          />
        ))}
      </div>

      {/* Empty state */}
      {filteredSimulators.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#666',
        }}>
          <div style={{ fontSize: '1rem', marginBottom: '1rem' }}>
            NO SIMULATORS FOUND
          </div>
          <div style={{ fontSize: '0.5rem' }}>
            TRY SELECTING A DIFFERENT CATEGORY
          </div>
        </div>
      )}

      {/* Footer credits */}
      <div style={{
        textAlign: 'center',
        marginTop: '3rem',
        padding: '1rem',
        borderTop: '2px solid #333',
      }}>
        <div style={{ fontSize: '0.4rem', color: '#666' }}>
          AVIATION LMS - INTERACTIVE TRAINING SYSTEM
        </div>
        <div style={{
          fontSize: '0.3rem',
          color: '#444',
          marginTop: '0.5rem',
        }}>
          INSERT COIN TO CONTINUE
        </div>
      </div>

      {/* Decorative pixel corners */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        display: 'flex',
        gap: '4px',
      }}>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{
            width: '8px',
            height: '8px',
            background: i === 0 ? '#ff0000' : i === 1 ? '#ffff00' : '#00ff00',
            opacity: 0.5,
          }} />
        ))}
      </div>
    </div>
  );
}
