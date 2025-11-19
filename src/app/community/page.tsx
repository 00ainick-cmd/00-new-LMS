'use client';

import React from 'react';
import { MessageCircle, Users, Trophy, TrendingUp } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';

const leaderboard = [
  { rank: 1, name: 'NeonNinja', points: 15420, level: 32 },
  { rank: 2, name: 'PixelMaster', points: 14850, level: 30 },
  { rank: 3, name: 'CodeWarrior', points: 13200, level: 28 },
  { rank: 4, name: 'Player One', points: 2450, level: 15 },
  { rank: 5, name: 'ByteRunner', points: 2100, level: 14 },
];

export default function CommunityPage() {
  const { playSound } = useSound();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Community</h1>
        <p className="text-gray-500">Connect with fellow learners</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leaderboard */}
        <div className="card-arcade p-5">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={20} className="text-neon-yellow" />
            <h2 className="text-lg font-semibold text-gray-200">Leaderboard</h2>
          </div>
          <div className="space-y-3">
            {leaderboard.map((player) => (
              <div
                key={player.rank}
                className={`
                  flex items-center gap-3 p-3 rounded-lg
                  ${player.name === 'Player One' ? 'bg-neon-cyan/10 border border-neon-cyan/30' : 'bg-arcade-bg'}
                `}
                onMouseEnter={() => playSound('hover')}
              >
                <span className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${player.rank === 1 ? 'bg-neon-yellow text-arcade-bg' :
                    player.rank === 2 ? 'bg-gray-400 text-arcade-bg' :
                    player.rank === 3 ? 'bg-orange-600 text-white' :
                    'bg-arcade-card text-gray-400'}
                `}>
                  {player.rank}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-gray-200">{player.name}</p>
                  <p className="text-xs text-gray-500">Level {player.level}</p>
                </div>
                <span className="text-sm font-bold text-neon-cyan">
                  {player.points.toLocaleString()} XP
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="card-arcade p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users size={20} className="text-neon-magenta" />
              <h2 className="text-lg font-semibold text-gray-200">Community Stats</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-arcade-bg rounded-lg">
                <p className="text-2xl font-bold text-neon-cyan">1,247</p>
                <p className="text-xs text-gray-500">Active Learners</p>
              </div>
              <div className="text-center p-3 bg-arcade-bg rounded-lg">
                <p className="text-2xl font-bold text-neon-magenta">89</p>
                <p className="text-xs text-gray-500">Online Now</p>
              </div>
            </div>
          </div>

          <div className="card-arcade p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle size={20} className="text-neon-cyan" />
              <h2 className="text-lg font-semibold text-gray-200">Discussion</h2>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Join the conversation with other learners
            </p>
            <button
              onClick={() => playSound('click')}
              className="w-full py-2 rounded-lg bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 transition-colors"
            >
              Open Forums
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
