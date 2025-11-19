"use client";

import { useState, useEffect } from "react";
import { X, Volume2, VolumeX, Maximize2, Minimize2 } from "lucide-react";
import { SimulatorData } from "./SimulatorCard";

interface ArcadeCabinetProps {
  simulator: SimulatorData;
  onClose: () => void;
}

export function ArcadeCabinet({ simulator, onClose }: ArcadeCabinetProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [score, setScore] = useState(0);
  const [credits, setCredits] = useState(99);

  // Simulate score incrementing for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setScore((prev) => prev + Math.floor(Math.random() * 100));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      {/* Arcade Cabinet Frame */}
      <div
        className={`
          relative bg-gradient-to-b from-gray-800 via-gray-900 to-black
          rounded-t-[3rem] rounded-b-xl
          border-4 border-purple-600
          shadow-[0_0_60px_rgba(168,85,247,0.4)]
          transition-all duration-300
          ${isFullscreen ? "w-full h-full rounded-none" : "w-full max-w-4xl"}
        `}
      >
        {/* Cabinet Top - Marquee */}
        <div className="relative bg-gradient-to-r from-purple-700 via-pink-600 to-purple-700 rounded-t-[2.5rem] p-4 border-b-4 border-yellow-400">
          {/* Marquee lights */}
          <div className="absolute top-0 left-0 right-0 h-2 flex justify-around">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i % 2 === 0 ? "bg-yellow-300 animate-pulse" : "bg-red-500 animate-pulse"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
          </div>

          <h1 className="text-center text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 drop-shadow-lg tracking-wider pt-2">
            {simulator.title.toUpperCase()}
          </h1>

          <p className="text-center text-sm text-pink-200 mt-1">
            CAET TRAINING SIMULATOR
          </p>
        </div>

        {/* Control buttons */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded border border-gray-600 text-gray-300 hover:text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded border border-gray-600 text-gray-300 hover:text-white transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-2 bg-red-600 hover:bg-red-500 rounded border border-red-400 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Screen bezel */}
        <div className="m-4 md:m-6 bg-black rounded-lg p-2 border-4 border-gray-700 shadow-inner">
          {/* CRT Screen effect */}
          <div className="relative bg-gray-900 rounded overflow-hidden aspect-video min-h-[300px]">
            {/* Scanlines overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)] z-20" />

            {/* Screen glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20" />

            {/* Simulator content placeholder */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-4 animate-bounce">🎮</div>
              <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">
                {simulator.title}
              </h2>
              <p className="text-gray-400 mb-6 max-w-md">
                {simulator.description}
              </p>

              {/* Blinking ready text */}
              <div className="animate-pulse">
                <p className="text-xl text-green-400 font-bold tracking-widest">
                  READY PLAYER ONE
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Simulator loading...
                </p>
              </div>

              {/* Skills being trained */}
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {simulator.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs bg-purple-900/50 border border-purple-500 rounded-full text-purple-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CRT flicker effect */}
            <div className="absolute inset-0 pointer-events-none animate-[flicker_0.15s_infinite] opacity-[0.02] bg-white z-30" />
          </div>
        </div>

        {/* Control Panel */}
        <div className="mx-4 md:mx-6 mb-4 bg-gradient-to-b from-gray-700 to-gray-800 rounded-lg p-4 border-2 border-gray-600">
          <div className="flex justify-between items-center">
            {/* Score display */}
            <div className="bg-black px-4 py-2 rounded border border-gray-600">
              <div className="text-xs text-red-500 font-bold">SCORE</div>
              <div className="text-xl font-mono text-red-400">{score.toString().padStart(8, "0")}</div>
            </div>

            {/* Joystick and buttons decoration */}
            <div className="hidden md:flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-900 rounded-full border-4 border-gray-600 flex items-center justify-center">
                <div className="w-4 h-8 bg-red-600 rounded-full" />
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-red-500 rounded-full border-2 border-red-400 shadow-lg" />
                <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-blue-400 shadow-lg" />
                <div className="w-8 h-8 bg-yellow-500 rounded-full border-2 border-yellow-400 shadow-lg" />
              </div>
            </div>

            {/* Credits */}
            <div className="bg-black px-4 py-2 rounded border border-gray-600">
              <div className="text-xs text-green-500 font-bold">CREDITS</div>
              <div className="text-xl font-mono text-green-400">{credits}</div>
            </div>
          </div>
        </div>

        {/* Coin slot decoration */}
        <div className="flex justify-center pb-4">
          <div className="bg-gray-700 px-6 py-2 rounded border-2 border-gray-600 text-center">
            <div className="w-16 h-1 bg-black rounded mb-1" />
            <span className="text-xs text-gray-400">INSERT COIN</span>
          </div>
        </div>

        {/* Cabinet side panels decoration */}
        <div className="absolute left-0 top-20 bottom-10 w-2 bg-gradient-to-b from-purple-600 via-pink-600 to-purple-600" />
        <div className="absolute right-0 top-20 bottom-10 w-2 bg-gradient-to-b from-purple-600 via-pink-600 to-purple-600" />
      </div>

      {/* Flicker animation keyframes */}
      <style jsx>{`
        @keyframes flicker {
          0%, 100% { opacity: 0.02; }
          50% { opacity: 0.04; }
        }
      `}</style>
    </div>
  );
}
