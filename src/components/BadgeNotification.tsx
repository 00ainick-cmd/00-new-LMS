'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { RARITY_CONFIG } from '@/data/badges';
import { motion, AnimatePresence } from 'framer-motion';

export default function BadgeNotification() {
  const { notification, clearNotification, soundEnabled } = useStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (notification?.show && soundEnabled) {
      // Play 8-bit fanfare sound
      playAchievementSound();
    }
  }, [notification, soundEnabled]);

  const playAchievementSound = () => {
    // Create 8-bit style achievement sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

    const playNote = (frequency: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + startTime);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + duration);

      oscillator.start(audioContext.currentTime + startTime);
      oscillator.stop(audioContext.currentTime + startTime + duration);
    };

    // 8-bit fanfare melody
    playNote(523.25, 0, 0.1);      // C5
    playNote(659.25, 0.1, 0.1);    // E5
    playNote(783.99, 0.2, 0.1);    // G5
    playNote(1046.50, 0.3, 0.3);   // C6
    playNote(783.99, 0.5, 0.1);    // G5
    playNote(1046.50, 0.6, 0.4);   // C6
  };

  if (!notification?.show) return null;

  const rarityConfig = RARITY_CONFIG[notification.badge.rarity];

  // Generate explosion particles
  const particles = Array.from({ length: 20 }, (_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const distance = 100 + Math.random() * 50;
    return {
      id: i,
      tx: Math.cos(angle) * distance,
      ty: Math.sin(angle) * distance,
      color: ['#00fff5', '#ffd93d', '#e94560', '#6bcb77'][i % 4],
    };
  });

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 notification-backdrop flex items-center justify-center z-50"
        onClick={clearNotification}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className="relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Explosion Particles */}
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="particle"
              style={{
                '--tx': `${particle.tx}px`,
                '--ty': `${particle.ty}px`,
                backgroundColor: particle.color,
                left: '50%',
                top: '50%',
              } as React.CSSProperties}
            />
          ))}

          {/* Badge Card */}
          <div className="arcade-card p-8 text-center max-w-sm">
            {/* Achievement Banner */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-pixel text-xs text-arcade-yellow mb-4"
            >
              🎉 ACHIEVEMENT UNLOCKED 🎉
            </motion.div>

            {/* Badge Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className={`w-24 h-24 mx-auto mb-4 rounded-xl border-4 flex items-center justify-center text-5xl bg-arcade-dark badge-${notification.badge.rarity}`}
              style={{ borderColor: rarityConfig.color }}
            >
              {notification.badge.icon}
            </motion.div>

            {/* Badge Name */}
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-pixel text-sm mb-2"
              style={{ color: rarityConfig.color }}
            >
              {notification.badge.name}
            </motion.h2>

            {/* Badge Description */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-300 text-sm mb-4"
            >
              {notification.badge.description}
            </motion.p>

            {/* Rarity & Points */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: `${rarityConfig.color}30`, color: rarityConfig.color }}
              >
                {rarityConfig.name}
              </span>
              <span className="text-arcade-yellow font-pixel text-xs">
                +{notification.badge.points} PTS
              </span>
            </motion.div>

            {/* Close Button */}
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              onClick={clearNotification}
              className="arcade-btn"
            >
              AWESOME!
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
