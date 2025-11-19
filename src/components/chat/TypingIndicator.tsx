import { useChatStore } from '@/lib/store';

interface Props {
  channelId: string;
}

export default function TypingIndicator({ channelId }: Props) {
  const { typingUsers, currentUser } = useChatStore();

  const channelTyping = (typingUsers[channelId] || []).filter(
    (user) => user.id !== currentUser?.id
  );

  if (channelTyping.length === 0) return null;

  const getTypingText = () => {
    if (channelTyping.length === 1) {
      return `${channelTyping[0].username} is typing`;
    } else if (channelTyping.length === 2) {
      return `${channelTyping[0].username} and ${channelTyping[1].username} are typing`;
    } else {
      return `${channelTyping.length} players are typing`;
    }
  };

  return (
    <div className="px-4 py-2 flex items-center gap-2 text-sm text-retro-text-secondary animate-fade-in">
      {/* Retro arcade sprite animation */}
      <div className="flex items-center gap-1">
        <div className="pixel-sprite w-4 h-4 relative">
          {/* Simple pixel art character */}
          <svg viewBox="0 0 16 16" className="w-full h-full animate-pixel-bounce">
            <rect x="6" y="2" width="4" height="4" fill="#58a6ff" />
            <rect x="4" y="6" width="8" height="6" fill="#58a6ff" />
            <rect x="4" y="12" width="2" height="2" fill="#58a6ff" />
            <rect x="10" y="12" width="2" height="2" fill="#58a6ff" />
            <rect x="6" y="3" width="1" height="1" fill="#0d1117" />
            <rect x="9" y="3" width="1" height="1" fill="#0d1117" />
          </svg>
        </div>
      </div>

      {/* Typing text with animated dots */}
      <span>{getTypingText()}</span>
      <span className="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </div>
  );
}
