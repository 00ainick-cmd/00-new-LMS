import { useState, useRef, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import toast from 'react-hot-toast';

const EmojiPicker = dynamic(() => import('@emoji-mart/react'), { ssr: false });

interface Props {
  onSendMessage: (content: string, attachments?: File[]) => void;
  onTypingStart: () => void;
  onTypingStop: () => void;
  placeholder?: string;
  disabled?: boolean;
  replyTo?: { id: string; username: string; content: string } | null;
  onCancelReply?: () => void;
}

export default function MessageInput({
  onSendMessage,
  onTypingStart,
  onTypingStop,
  placeholder = 'Type a message...',
  disabled = false,
  replyTo,
  onCancelReply,
}: Props) {
  const [message, setMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200
      )}px`;
    }
  }, [message]);

  // Handle typing indicators
  const handleTyping = useCallback(() => {
    if (!isTyping) {
      setIsTyping(true);
      onTypingStart();
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      onTypingStop();
    }, 2000);
  }, [isTyping, onTypingStart, onTypingStop]);

  // File drop handling
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const validFiles = acceptedFiles.filter((file) => {
      if (file.size > maxSize) {
        toast.error(`${file.name} is too large (max 10MB)`);
        return false;
      }
      return true;
    });
    setAttachments((prev) => [...prev, ...validFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.md', '.json', '.js', '.ts', '.py'],
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim() && attachments.length === 0) return;

    onSendMessage(message.trim(), attachments);
    setMessage('');
    setAttachments([]);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    setIsTyping(false);
    onTypingStop();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const addEmoji = (emoji: any) => {
    const cursor = textareaRef.current?.selectionStart || message.length;
    const newMessage =
      message.slice(0, cursor) + emoji.native + message.slice(cursor);
    setMessage(newMessage);
    setShowEmoji(false);
    textareaRef.current?.focus();
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="border-t-2 border-retro-border bg-retro-gray/50 p-4">
      {/* Reply indicator */}
      {replyTo && (
        <div className="mb-3 p-2 bg-retro-darker rounded flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-retro-accent">↩</span>
            <span className="text-retro-text-secondary">
              Replying to{' '}
              <span className="text-retro-accent">@{replyTo.username}</span>
            </span>
            <span className="text-retro-text-secondary truncate max-w-xs">
              {replyTo.content}
            </span>
          </div>
          <button
            onClick={onCancelReply}
            className="text-retro-text-secondary hover:text-retro-text"
          >
            ✕
          </button>
        </div>
      )}

      {/* Attachments preview */}
      {attachments.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {attachments.map((file, index) => (
            <div
              key={index}
              className="relative group bg-retro-darker p-2 rounded flex items-center gap-2"
            >
              {file.type.startsWith('image/') ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="w-12 h-12 object-cover rounded"
                />
              ) : (
                <div className="w-12 h-12 bg-retro-gray flex items-center justify-center rounded">
                  <span className="text-xs text-retro-text-secondary">
                    {file.name.split('.').pop()?.toUpperCase()}
                  </span>
                </div>
              )}
              <span className="text-xs text-retro-text truncate max-w-[100px]">
                {file.name}
              </span>
              <button
                onClick={() => removeAttachment(index)}
                className="absolute -top-1 -right-1 w-5 h-5 bg-retro-red rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input area */}
      <form onSubmit={handleSubmit} {...getRootProps()}>
        <input {...getInputProps()} />

        <div
          className={clsx(
            'relative flex items-end gap-2 rounded-lg p-2 bg-retro-darker border-2',
            isDragActive ? 'border-retro-accent' : 'border-retro-border'
          )}
        >
          {/* Attach button */}
          <label className="flex-shrink-0 p-2 text-retro-text-secondary hover:text-retro-text cursor-pointer">
            <input
              type="file"
              className="hidden"
              multiple
              onChange={(e) => {
                if (e.target.files) {
                  onDrop(Array.from(e.target.files));
                }
              }}
            />
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
          </label>

          {/* Text input */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent border-none outline-none resize-none text-retro-text placeholder-retro-text-secondary"
          />

          {/* Emoji button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmoji(!showEmoji)}
              className="p-2 text-retro-text-secondary hover:text-retro-text"
            >
              <span className="text-lg">😀</span>
            </button>

            {showEmoji && (
              <div className="absolute bottom-full right-0 mb-2 z-50">
                <EmojiPicker
                  data={async () => {
                    const response = await fetch(
                      'https://cdn.jsdelivr.net/npm/@emoji-mart/data'
                    );
                    return response.json();
                  }}
                  onEmojiSelect={addEmoji}
                  theme="dark"
                  previewPosition="none"
                />
              </div>
            )}
          </div>

          {/* Send button */}
          <button
            type="submit"
            disabled={disabled || (!message.trim() && attachments.length === 0)}
            className={clsx(
              'flex-shrink-0 p-2 rounded transition-colors',
              message.trim() || attachments.length > 0
                ? 'text-retro-accent hover:bg-retro-accent/20'
                : 'text-retro-text-secondary cursor-not-allowed'
            )}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>

        {isDragActive && (
          <div className="absolute inset-0 bg-retro-accent/10 flex items-center justify-center pointer-events-none">
            <p className="text-retro-accent font-pixel text-sm">
              Drop files here
            </p>
          </div>
        )}
      </form>

      {/* Formatting help */}
      <div className="mt-2 text-xs text-retro-text-secondary">
        <span className="mr-4">
          <code className="bg-retro-darker px-1">**bold**</code>
        </span>
        <span className="mr-4">
          <code className="bg-retro-darker px-1">`code`</code>
        </span>
        <span>
          <code className="bg-retro-darker px-1">```code block```</code>
        </span>
      </div>
    </div>
  );
}
