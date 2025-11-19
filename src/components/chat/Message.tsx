import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import hljs from 'highlight.js';
import clsx from 'clsx';
import { MessageData } from '@/lib/socket';
import { useChatStore } from '@/lib/store';

interface Props {
  message: MessageData;
  onReply: (message: MessageData) => void;
  onReact: (messageId: string, emoji: string) => void;
  onEdit: (messageId: string, content: string) => void;
  onDelete: (messageId: string) => void;
  onFlag: (messageId: string) => void;
  showThread?: boolean;
  onOpenThread?: (message: MessageData) => void;
}

export default function Message({
  message,
  onReply,
  onReact,
  onEdit,
  onDelete,
  onFlag,
  showThread = true,
  onOpenThread,
}: Props) {
  const { currentUser } = useChatStore();
  const [showActions, setShowActions] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [showEditHistory, setShowEditHistory] = useState(false);

  const isOwner = currentUser?.id === message.userId;
  const isModerator = ['admin', 'moderator'].includes(currentUser?.role || '');

  const quickReactions = ['👍', '❤️', '😂', '😮', '😢', '🎮'];

  const formatContent = (content: string) => {
    // Format code blocks
    let formatted = content.replace(
      /```(\w+)?\n?([\s\S]*?)```/g,
      (_, lang, code) => {
        const language = lang || 'plaintext';
        const highlighted = hljs.getLanguage(language)
          ? hljs.highlight(code.trim(), { language }).value
          : hljs.highlightAuto(code.trim()).value;
        return `<pre class="hljs"><code class="language-${language}">${highlighted}</code></pre>`;
      }
    );

    // Format inline code
    formatted = formatted.replace(
      /`([^`]+)`/g,
      '<code>$1</code>'
    );

    // Format bold
    formatted = formatted.replace(
      /\*\*([^*]+)\*\*/g,
      '<strong>$1</strong>'
    );

    // Format mentions
    formatted = formatted.replace(
      /@(\w+)/g,
      '<span class="mention">@$1</span>'
    );

    // Format links
    formatted = formatted.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
    );

    // Format line breaks
    formatted = formatted.replace(/\n/g, '<br/>');

    return formatted;
  };

  const handleSaveEdit = () => {
    if (editContent.trim() !== message.content) {
      onEdit(message.id, editContent.trim());
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditContent(message.content);
    setIsEditing(false);
  };

  return (
    <div
      className={clsx(
        'group px-4 py-2 hover:bg-retro-gray/30 transition-colors animate-fade-in',
        message.parentId && 'ml-8 border-l-2 border-retro-border pl-4'
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        setShowActions(false);
        setShowReactions(false);
      }}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0 w-10 h-10 rounded bg-retro-gray flex items-center justify-center font-bold text-sm">
          {message.user.avatar ? (
            <img
              src={message.user.avatar}
              alt={message.user.username}
              className="w-full h-full rounded object-cover"
            />
          ) : (
            message.user.username[0].toUpperCase()
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-semibold text-retro-text">
              {message.user.displayName || message.user.username}
            </span>
            <span className="text-xs text-retro-text-secondary">
              {formatDistanceToNow(new Date(message.createdAt), {
                addSuffix: true,
              })}
            </span>
            {message.isEdited && (
              <button
                onClick={() => setShowEditHistory(!showEditHistory)}
                className="text-xs text-retro-text-secondary hover:text-retro-accent"
              >
                (edited)
              </button>
            )}
          </div>

          {/* Message content */}
          {isEditing ? (
            <div className="space-y-2">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full bg-retro-darker border-2 border-retro-border rounded p-2 text-retro-text resize-none"
                rows={3}
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveEdit}
                  className="text-xs text-retro-green hover:underline"
                >
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="text-xs text-retro-red hover:underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div
              className="message-content text-retro-text"
              dangerouslySetInnerHTML={{ __html: formatContent(message.content) }}
            />
          )}

          {/* Attachments */}
          {message.attachments && message.attachments.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {message.attachments.map((attachment) => (
                <a
                  key={attachment.id}
                  href={attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {attachment.fileType.startsWith('image/') ? (
                    <img
                      src={attachment.url}
                      alt={attachment.filename}
                      className="max-w-sm max-h-64 rounded border-2 border-retro-border"
                    />
                  ) : (
                    <div className="bg-retro-darker p-3 rounded border-2 border-retro-border flex items-center gap-2">
                      <span className="text-retro-accent">📎</span>
                      <span className="text-sm text-retro-text">
                        {attachment.filename}
                      </span>
                    </div>
                  )}
                </a>
              ))}
            </div>
          )}

          {/* Reactions */}
          {message.reactions && message.reactions.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {message.reactions.map((reaction) => (
                <button
                  key={reaction.emoji}
                  onClick={() => onReact(message.id, reaction.emoji)}
                  className={clsx(
                    'px-2 py-1 rounded text-sm flex items-center gap-1',
                    'bg-retro-darker border border-retro-border',
                    reaction.users.includes(currentUser?.id || '')
                      ? 'border-retro-accent'
                      : 'hover:border-retro-accent'
                  )}
                >
                  <span>{reaction.emoji}</span>
                  <span className="text-retro-text-secondary">
                    {reaction.count}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Thread indicator */}
          {showThread && message.replyCount && message.replyCount > 0 && (
            <button
              onClick={() => onOpenThread?.(message)}
              className="mt-2 text-sm text-retro-accent hover:underline flex items-center gap-1"
            >
              <span>💬</span>
              <span>
                {message.replyCount} {message.replyCount === 1 ? 'reply' : 'replies'}
              </span>
            </button>
          )}
        </div>

        {/* Action buttons */}
        {showActions && !isEditing && (
          <div className="flex-shrink-0 flex items-center gap-1 bg-retro-gray border border-retro-border rounded p-1">
            {/* React */}
            <div className="relative">
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="p-1 text-retro-text-secondary hover:text-retro-text"
                title="Add reaction"
              >
                😀
              </button>

              {showReactions && (
                <div className="reaction-popup bottom-full mb-1 right-0">
                  {quickReactions.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        onReact(message.id, emoji);
                        setShowReactions(false);
                      }}
                      className="p-1 hover:bg-retro-accent/20 rounded"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reply */}
            <button
              onClick={() => onReply(message)}
              className="p-1 text-retro-text-secondary hover:text-retro-text"
              title="Reply"
            >
              ↩
            </button>

            {/* Edit (owner only) */}
            {isOwner && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 text-retro-text-secondary hover:text-retro-text"
                title="Edit"
              >
                ✏️
              </button>
            )}

            {/* Delete (owner or moderator) */}
            {(isOwner || isModerator) && (
              <button
                onClick={() => onDelete(message.id)}
                className="p-1 text-retro-text-secondary hover:text-retro-red"
                title="Delete"
              >
                🗑️
              </button>
            )}

            {/* Flag (not owner) */}
            {!isOwner && (
              <button
                onClick={() => onFlag(message.id)}
                className="p-1 text-retro-text-secondary hover:text-retro-yellow"
                title="Flag message"
              >
                🚩
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
