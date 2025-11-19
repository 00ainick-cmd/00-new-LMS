"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Clock, Zap } from "lucide-react";

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
}

export interface SimulatorData {
  id: string;
  title: string;
  description: string;
  previewImage: string;
  skills: string[];
  estimatedTime: string;
  leaderboard: LeaderboardEntry[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

interface SimulatorCardProps {
  simulator: SimulatorData;
  onLaunch: (simulator: SimulatorData) => void;
}

export function SimulatorCard({ simulator, onLaunch }: SimulatorCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const difficultyColor = {
    Beginner: "text-green-400",
    Intermediate: "text-yellow-400",
    Advanced: "text-red-400",
  };

  return (
    <div
      className={`
        relative overflow-hidden rounded-lg border-4 border-purple-500
        bg-gradient-to-b from-gray-900 to-gray-800
        transition-all duration-300 transform
        ${isHovered ? "scale-105 shadow-[0_0_30px_rgba(168,85,247,0.5)]" : "shadow-lg"}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Scanline effect overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />

      {/* Neon glow border effect */}
      <div className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute inset-0 rounded-lg animate-pulse bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20" />
      </div>

      {/* Preview Image */}
      <div className="relative h-40 bg-gray-700 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl opacity-30">🎮</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />

        {/* Difficulty Badge */}
        <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 rounded border border-purple-500">
          <span className={`text-xs font-bold ${difficultyColor[simulator.difficulty]}`}>
            {simulator.difficulty.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
          {simulator.title}
        </h3>

        <p className="text-sm text-gray-400 line-clamp-2">
          {simulator.description}
        </p>

        {/* Skills */}
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-purple-400 font-semibold">
            <Zap className="w-3 h-3" />
            SKILLS TAUGHT
          </div>
          <div className="flex flex-wrap gap-1">
            {simulator.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-0.5 text-xs bg-purple-900/50 border border-purple-500/50 rounded text-purple-300"
              >
                {skill}
              </span>
            ))}
            {simulator.skills.length > 3 && (
              <span className="px-2 py-0.5 text-xs bg-gray-800 border border-gray-600 rounded text-gray-400">
                +{simulator.skills.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Time Estimate */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span>{simulator.estimatedTime}</span>
        </div>

        {/* Leaderboard */}
        <div className="space-y-2">
          <div className="flex items-center gap-1 text-xs text-yellow-400 font-semibold">
            <Trophy className="w-3 h-3" />
            HIGH SCORES
          </div>
          <div className="space-y-1 text-xs">
            {simulator.leaderboard.slice(0, 3).map((entry) => (
              <div
                key={entry.rank}
                className="flex justify-between items-center px-2 py-1 bg-black/30 rounded"
              >
                <span className="text-gray-400">
                  <span className={`font-bold ${
                    entry.rank === 1 ? "text-yellow-400" :
                    entry.rank === 2 ? "text-gray-300" :
                    "text-amber-600"
                  }`}>
                    #{entry.rank}
                  </span>{" "}
                  {entry.name}
                </span>
                <span className="font-mono text-cyan-400">{entry.score.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Launch Button */}
        <Button
          onClick={() => onLaunch(simulator)}
          className={`
            w-full mt-4 py-3 text-lg font-bold
            bg-gradient-to-r from-green-500 to-emerald-600
            hover:from-green-400 hover:to-emerald-500
            border-2 border-green-400
            text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]
            transition-all duration-200
            animate-pulse hover:animate-none
            relative overflow-hidden
          `}
        >
          <span className="relative z-10 tracking-widest">
            ▶ PRESS START
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
        </Button>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />
    </div>
  );
}
