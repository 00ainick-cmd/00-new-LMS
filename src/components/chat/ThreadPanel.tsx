import { useState, useEffect } from 'react';
import { MessageData } from '@/lib/socket';
import Message from './Message';
import MessageInput from './MessageInput';
import { useChatStore } from '@/lib/store';

interface Props {
  parentMessage: MessageData;
  onClose: () => void;
  onSendReply: (content: string, attachments?: File[]) => void;
  onReact: (messageId: string, emoji: string) => void;
  onEdit: (messageId: string, content: string) => void;
  onDelete: (messageId: string) => void;
  onFlag: (messageId: string) => void;
}

export default function ThreadPanel({
  parentMessage,
  onClose,
  onSendReply,
  onReact,
  onEdit,
  onDelete,
  onFlag,
}: Props) {
  const { threadMessages } = useChatStore();

  return (
    <div className="w-96 border-l-2 border-retro-border bg-retro-dark flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b-2 border-retro-border flex items-center justify-between">
        <div>
          <h3 className="font-pixel text-xs text-retro-accent">THREAD</h3>
          <p className="text-sm text-retro-text-secondary mt-1">
            {threadMessages.length} replies
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-retro-text-secondary hover:text-retro-text"
        >
          ✕
        </button>
      </div>

      {/* Parent message */}
      <div className="flex-shrink-0 border-b border-retro-border">
        <Message
          message={parentMessage}
          onReply={() => {}}
          onReact={onReact}
          onEdit={onEdit}
          onDelete={onDelete}
          onFlag={onFlag}
          showThread={false}
        />
      </div>

      {/* Thread replies */}
      <div className="flex-1 overflow-y-auto">
        {threadMessages.map((msg) => (
          <Message
            key={msg.id}
            message={msg}
            onReply={() => {}}
            onReact={onReact}
            onEdit={onEdit}
            onDelete={onDelete}
            onFlag={onFlag}
            showThread={false}
          />
        ))}
      </div>

      {/* Reply input */}
      <div className="flex-shrink-0">
        <MessageInput
          onSendMessage={onSendReply}
          onTypingStart={() => {}}
          onTypingStop={() => {}}
          placeholder="Reply in thread..."
        />
      </div>
    </div>
  );
}
