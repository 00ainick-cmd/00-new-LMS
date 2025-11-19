'use client';

import { useEffect, useState } from 'react';
import { getHighScores, HighScore } from '@/utils/storage';

interface HighScoreBoardProps {
  simulatorId: string;
  maxEntries?: number;
}

export default function HighScoreBoard({ simulatorId, maxEntries = 5 }: HighScoreBoardProps) {
  const [scores, setScores] = useState<HighScore[]>([]);

  useEffect(() => {
    setScores(getHighScores(simulatorId).slice(0, maxEntries));
  }, [simulatorId, maxEntries]);

  if (scores.length === 0) {
    return (
      <div style={{
        background: '#1a1a2e',
        border: '2px solid #333',
        padding: '1rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '0.6rem', color: '#ff00ff', marginBottom: '0.5rem' }}>
          HIGH SCORES
        </div>
        <div style={{ fontSize: '0.4rem', color: '#666' }}>
          NO SCORES YET
        </div>
        <div style={{ fontSize: '0.3rem', color: '#444', marginTop: '0.25rem' }}>
          BE THE FIRST!
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: '#1a1a2e',
      border: '2px solid #00ff00',
      padding: '1rem',
    }}>
      <div style={{
        fontSize: '0.6rem',
        color: '#ff00ff',
        marginBottom: '1rem',
        textAlign: 'center',
        textShadow: '0 0 5px #ff00ff',
      }}>
        HIGH SCORES
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {scores.map((score, index) => (
          <div
            key={`${score.playerName}-${score.date}`}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.25rem 0',
              borderBottom: index < scores.length - 1 ? '1px solid #333' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{
                fontSize: '0.5rem',
                color: index === 0 ? '#ffff00' : index === 1 ? '#cccccc' : index === 2 ? '#cd7f32' : '#666',
                width: '1.5rem',
              }}>
                {index + 1}.
              </span>
              <span style={{
                fontSize: '0.5rem',
                color: index === 0 ? '#ffff00' : '#00ff00',
              }}>
                {score.playerName}
              </span>
            </div>
            <span style={{
              fontSize: '0.5rem',
              color: '#ffff00',
              textShadow: index === 0 ? '0 0 5px #ffff00' : 'none',
            }}>
              {score.score.toString().padStart(6, '0')}
            </span>
          </div>
        ))}
      </div>

      <div style={{
        fontSize: '0.3rem',
        color: '#444',
        textAlign: 'center',
        marginTop: '0.75rem',
      }}>
        CAN YOU BEAT THEM?
      </div>
    </div>
  );
}
