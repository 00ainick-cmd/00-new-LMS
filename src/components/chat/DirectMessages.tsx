import { useState, useEffect, useRef } from 'react';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';
import { DirectMessageData } from '@/lib/socket';
import { useChatStore } from '@/lib/store';

interface OnlineUser {
  id: string;
  username: string;
  displayName?: string;
  avatar?: string;
  status: string;
}

interface Props {
  user: OnlineUser;
  messages: DirectMessageData[];
  onSendMessage: (content: string) => void;
  onClose: () => void;
  onMarkRead: (dmId: string) => void;
}

export default function DirectMessages({
  user,
  messages,
  onSendMessage,
  onClose,
  onMarkRead,
}: Props) {
  const { currentUser } = useChatStore();
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mark messages as read
  useEffect(() => {
    messages.forEach((msg) => {
      if (!msg.isRead && msg.senderId !== currentUser?.id) {
        onMarkRead(msg.id);
      }
    });
  }, [messages, currentUser, onMarkRead]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    onSendMessage(message.trim());
    setMessage('');
  };

  return (
    <div className="flex flex-col h-full bg-retro-dark">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b-2 border-retro-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded bg-retro-gray flex items-center justify-center font-bold">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-full h-full rounded object-cover"
                />
              ) : (
                user.username[0].toUpperCase()
              )}
            </div>
            <span
              className={clsx(
                'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-retro-dark',
                {
                  'status-online': user.status === 'online',
                  'status-away': user.status === 'away',
                  'status-busy': user.status === 'busy',
                  'status-offline': user.status === 'offline',
                }
              )}
            />
          </div>
          <div>
            <h3 className="font-semibold text-retro-text">
              {user.displayName || user.username}
            </h3>
            <p className="text-xs text-retro-text-secondary capitalize">
              {user.status}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-retro-text-secondary hover:text-retro-text"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-retro-text-secondary py-8">
            <p className="font-pixel text-xs mb-2">START A CONVERSATION</p>
            <p className="text-sm">
              This is the beginning of your direct message history with{' '}
              {user.displayName || user.username}
            </p>
          </div>
        )}

        {messages.map((msg) => {
          const isOwn = msg.senderId === currentUser?.id;

          return (
            <div
              key={msg.id}
              className={clsx(
                'flex',
                isOwn ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={clsx(
                  'max-w-[80%] px-4 py-2 rounded-lg',
                  isOwn
                    ? 'bg-retro-accent/20 text-retro-text'
                    : 'bg-retro-gray text-retro-text'
                )}
              >
                <p className="break-words">{msg.content}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-retro-text-secondary">
                    {formatDistanceToNow(new Date(msg.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                  {isOwn && msg.isRead && (
                    <span className="text-xs text-retro-green">✓✓</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex-shrink-0 p-4 border-t-2 border-retro-border"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Message ${user.displayName || user.username}...`}
            className="flex-1 retro-input"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className={clsx(
              'retro-btn',
              message.trim()
                ? 'retro-btn-primary'
                : 'opacity-50 cursor-not-allowed'
            )}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
