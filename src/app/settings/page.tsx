'use client';

import React from 'react';
import { Volume2, VolumeX, Moon, Bell, User, Shield, Palette } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';
import { useAuth } from '@/contexts/AuthContext';

export default function SettingsPage() {
  const { soundEnabled, toggleSound, playSound } = useSound();
  const { user } = useAuth();

  const handleSoundToggle = () => {
    toggleSound();
    if (!soundEnabled) {
      setTimeout(() => playSound('success'), 10);
    }
  };

  const SettingItem = ({
    icon,
    title,
    description,
    action,
  }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    action: React.ReactNode;
  }) => (
    <div
      className="flex items-center justify-between p-4 bg-arcade-bg rounded-lg hover:bg-arcade-card-hover transition-colors"
      onMouseEnter={() => playSound('hover')}
    >
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-lg bg-arcade-card text-neon-cyan">{icon}</div>
        <div>
          <h3 className="font-medium text-gray-200">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
      {action}
    </div>
  );

  const Toggle = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <button
      onClick={onToggle}
      className={`
        relative w-12 h-6 rounded-full transition-colors duration-200
        ${enabled ? 'bg-neon-cyan' : 'bg-arcade-border'}
      `}
    >
      <div
        className={`
          absolute top-1 w-4 h-4 rounded-full bg-white shadow-md
          transition-transform duration-200
          ${enabled ? 'left-7' : 'left-1'}
        `}
      />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Settings</h1>
        <p className="text-gray-500">Customize your learning experience</p>
      </div>

      {/* Sound & Display */}
      <div className="card-arcade p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Sound & Display</h2>

        <SettingItem
          icon={soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          title="Sound Effects"
          description="Play retro sound effects for interactions"
          action={<Toggle enabled={soundEnabled} onToggle={handleSoundToggle} />}
        />

        <SettingItem
          icon={<Moon size={20} />}
          title="Dark Mode"
          description="Always enabled for that authentic arcade feel"
          action={
            <span className="text-xs text-neon-cyan px-2 py-1 bg-neon-cyan/10 rounded">
              Always On
            </span>
          }
        />

        <SettingItem
          icon={<Palette size={20} />}
          title="Scanline Effect"
          description="CRT-style scanline overlay"
          action={<Toggle enabled={true} onToggle={() => playSound('click')} />}
        />
      </div>

      {/* Notifications */}
      <div className="card-arcade p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Notifications</h2>

        <SettingItem
          icon={<Bell size={20} />}
          title="Push Notifications"
          description="Get notified about achievements and streaks"
          action={<Toggle enabled={true} onToggle={() => playSound('click')} />}
        />

        <SettingItem
          icon={<Bell size={20} />}
          title="Email Updates"
          description="Weekly progress reports and recommendations"
          action={<Toggle enabled={false} onToggle={() => playSound('click')} />}
        />
      </div>

      {/* Account */}
      <div className="card-arcade p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Account</h2>

        <SettingItem
          icon={<User size={20} />}
          title="Profile Information"
          description={user?.email || 'Update your profile details'}
          action={
            <button
              onClick={() => playSound('click')}
              className="text-sm text-neon-cyan hover:underline"
            >
              Edit
            </button>
          }
        />

        <SettingItem
          icon={<Shield size={20} />}
          title="Privacy & Security"
          description="Manage your security settings"
          action={
            <button
              onClick={() => playSound('click')}
              className="text-sm text-neon-cyan hover:underline"
            >
              Manage
            </button>
          }
        />
      </div>

      {/* Sound Test */}
      <div className="card-arcade p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Sound Test</h2>
        <p className="text-sm text-gray-500 mb-4">
          Test the retro sound effects used throughout the app
        </p>
        <div className="flex flex-wrap gap-2">
          {['click', 'hover', 'success', 'levelUp', 'badge', 'combo', 'error'].map(
            (sound) => (
              <button
                key={sound}
                onClick={() => playSound(sound as 'click' | 'hover' | 'success' | 'levelUp' | 'badge' | 'combo' | 'error')}
                className="
                  px-4 py-2 text-sm font-medium rounded-lg
                  bg-arcade-bg border border-arcade-border
                  text-gray-300 hover:text-neon-cyan hover:border-neon-cyan
                  transition-colors duration-200
                "
              >
                {sound}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
