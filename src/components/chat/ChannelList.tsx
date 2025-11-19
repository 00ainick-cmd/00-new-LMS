import { useState } from 'react';
import clsx from 'clsx';
import { useChatStore } from '@/lib/store';

interface Channel {
  id: string;
  name: string;
  description?: string;
  topic?: string;
  isDefault: boolean;
  isArchived: boolean;
  unreadCount?: number;
}

interface Props {
  channels: Channel[];
  onSelectChannel: (channel: Channel) => void;
}

export default function ChannelList({ channels, onSelectChannel }: Props) {
  const { activeChannel } = useChatStore();
  const [hoveredChannel, setHoveredChannel] = useState<string | null>(null);

  return (
    <div className="space-y-1">
      <div className="px-3 py-2">
        <h3 className="font-pixel text-xs text-retro-text-secondary uppercase tracking-wider">
          Channels
        </h3>
      </div>

      {channels.map((channel) => (
        <div
          key={channel.id}
          className="relative"
          onMouseEnter={() => setHoveredChannel(channel.id)}
          onMouseLeave={() => setHoveredChannel(null)}
        >
          <button
            onClick={() => onSelectChannel(channel)}
            className={clsx(
              'channel-item w-full px-3 py-2 flex items-center gap-2 text-left',
              'transition-colors duration-150',
              activeChannel?.id === channel.id
                ? 'bg-retro-accent/20 text-retro-accent'
                : 'text-retro-text-secondary hover:text-retro-text hover:bg-retro-gray/50'
            )}
          >
            <span className="text-retro-text-secondary">#</span>
            <span className="flex-1 truncate">{channel.name}</span>

            {/* Unread indicator */}
            {channel.unreadCount && channel.unreadCount > 0 && (
              <span className="bg-retro-red text-xs px-1.5 py-0.5 rounded font-bold">
                {channel.unreadCount > 99 ? '99+' : channel.unreadCount}
              </span>
            )}
          </button>

          {/* Description tooltip */}
          {hoveredChannel === channel.id && channel.description && (
            <div className="absolute left-full ml-2 top-0 z-50 w-64 p-3 bg-retro-gray border-2 border-retro-border rounded-lg shadow-lg animate-fade-in">
              <div className="font-pixel text-xs text-retro-accent mb-1">
                #{channel.name}
              </div>
              <p className="text-sm text-retro-text-secondary">
                {channel.description}
              </p>
              {channel.topic && (
                <p className="text-xs text-retro-text-secondary mt-2 pt-2 border-t border-retro-border">
                  Topic: {channel.topic}
                </p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
