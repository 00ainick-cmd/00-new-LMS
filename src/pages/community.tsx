import { useEffect, useState, useRef, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { getSocket, MessageData, DirectMessageData } from '@/lib/socket';
import { useChatStore } from '@/lib/store';
import ChannelList from '@/components/chat/ChannelList';
import UserList from '@/components/chat/UserList';
import Message from '@/components/chat/Message';
import MessageInput from '@/components/chat/MessageInput';
import TypingIndicator from '@/components/chat/TypingIndicator';
import JoinMessage from '@/components/chat/JoinMessage';
import ThreadPanel from '@/components/chat/ThreadPanel';
import DirectMessages from '@/components/chat/DirectMessages';

interface JoinEvent {
  id: string;
  type: 'join' | 'leave';
  username: string;
  timestamp: number;
}

export default function Community() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    currentUser,
    setCurrentUser,
    channels,
    setChannels,
    activeChannel,
    setActiveChannel,
    messages,
    addMessage,
    setMessages,
    updateMessage,
    deleteMessage,
    onlineUsers,
    setOnlineUsers,
    addOnlineUser,
    removeOnlineUser,
    updateUserStatus,
    setTypingUser,
    removeTypingUser,
    activeThread,
    setActiveThread,
    threadMessages,
    setThreadMessages,
    directMessages,
    setDirectMessages,
    addDirectMessage,
    activeDMUser,
    setActiveDMUser,
    addNotification,
  } = useChatStore();

  const [joinEvents, setJoinEvents] = useState<JoinEvent[]>([]);
  const [replyTo, setReplyTo] = useState<MessageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // Initialize user data
  useEffect(() => {
    if (session?.user) {
      setCurrentUser({
        id: (session.user as any).id,
        username: (session.user as any).username,
        email: session.user.email || '',
        displayName: (session.user as any).displayName,
        avatar: (session.user as any).avatar,
        status: 'online',
        role: (session.user as any).role,
      });
    }
  }, [session, setCurrentUser]);

  // Fetch initial data
  useEffect(() => {
    if (!currentUser) return;

    const fetchData = async () => {
      try {
        // Fetch channels
        const channelsRes = await fetch('/api/channels');
        const channelsData = await channelsRes.json();
        setChannels(channelsData);

        // Set default channel
        if (channelsData.length > 0 && !activeChannel) {
          const defaultChannel = channelsData.find((c: any) => c.name === 'general') || channelsData[0];
          setActiveChannel(defaultChannel);
        }

        // Fetch online users
        const usersRes = await fetch('/api/users/online');
        const usersData = await usersRes.json();
        setOnlineUsers(usersData);

        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load data');
      }
    };

    fetchData();
  }, [currentUser, setChannels, setOnlineUsers, activeChannel, setActiveChannel]);

  // Fetch messages when channel changes
  useEffect(() => {
    if (!activeChannel) return;

    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/channels/${activeChannel.id}/messages`);
        const data = await res.json();
        setMessages(activeChannel.id, data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [activeChannel, setMessages]);

  // Socket.io connection
  useEffect(() => {
    if (!currentUser) return;

    const socket = getSocket();

    // Authenticate
    socket.emit('auth', currentUser.id);

    // Join current channel
    if (activeChannel) {
      socket.emit('channel:join', activeChannel.id);
    }

    // Event handlers
    socket.on('message:new', (message: MessageData) => {
      if (message.parentId) {
        // Thread message
        if (activeThread?.id === message.parentId) {
          setThreadMessages([...threadMessages, message]);
        }
      } else {
        addMessage(message.channelId, message);
      }

      // Play notification sound
      if (message.userId !== currentUser.id) {
        playNotificationSound();
      }
    });

    socket.on('message:update', (message: MessageData) => {
      updateMessage(message.channelId, message);
    });

    socket.on('message:delete', ({ messageId, channelId }) => {
      deleteMessage(channelId, messageId);
    });

    socket.on('message:reaction', (data) => {
      // Update message reactions in state
      const channelMessages = messages[activeChannel?.id || ''] || [];
      const msg = channelMessages.find((m) => m.id === data.messageId);
      if (msg) {
        const updatedReactions = [...(msg.reactions || [])];
        const existing = updatedReactions.find((r) => r.emoji === data.emoji);

        if (data.action === 'add') {
          if (existing) {
            existing.count++;
            existing.users.push(data.userId);
          } else {
            updatedReactions.push({
              emoji: data.emoji,
              count: 1,
              users: [data.userId],
            });
          }
        } else {
          if (existing) {
            existing.count--;
            existing.users = existing.users.filter((u) => u !== data.userId);
            if (existing.count === 0) {
              updatedReactions.splice(updatedReactions.indexOf(existing), 1);
            }
          }
        }

        updateMessage(activeChannel?.id || '', {
          ...msg,
          reactions: updatedReactions,
        });
      }
    });

    socket.on('typing:start', (data) => {
      setTypingUser(data.channelId, {
        id: data.userId,
        username: data.username,
        timestamp: Date.now(),
      });
    });

    socket.on('typing:stop', (data) => {
      removeTypingUser(data.channelId, data.userId);
    });

    socket.on('user:online', (data) => {
      addOnlineUser({
        id: data.userId,
        username: data.username,
        status: 'online',
      });
    });

    socket.on('user:offline', (data) => {
      updateUserStatus(data.userId, 'offline');
    });

    socket.on('user:status', (data) => {
      updateUserStatus(data.userId, data.status);
    });

    socket.on('channel:join', (data) => {
      if (data.channelId === activeChannel?.id) {
        setJoinEvents((prev) => [
          ...prev,
          {
            id: `${data.userId}-${Date.now()}`,
            type: 'join',
            username: data.username,
            timestamp: Date.now(),
          },
        ]);

        // Remove after 5 seconds
        setTimeout(() => {
          setJoinEvents((prev) =>
            prev.filter((e) => e.timestamp > Date.now() - 5000)
          );
        }, 5000);
      }
    });

    socket.on('channel:leave', (data) => {
      if (data.channelId === activeChannel?.id) {
        setJoinEvents((prev) => [
          ...prev,
          {
            id: `${data.userId}-${Date.now()}`,
            type: 'leave',
            username: data.username,
            timestamp: Date.now(),
          },
        ]);
      }
    });

    socket.on('dm:new', (dm: DirectMessageData) => {
      const oderId =
        dm.senderId === currentUser.id ? dm.receiverId : dm.senderId;
      addDirectMessage(oderId, dm);

      if (dm.senderId !== currentUser.id) {
        playNotificationSound();
        toast(`New message from ${dm.sender.displayName || dm.sender.username}`);
      }
    });

    socket.on('dm:read', ({ dmId, readBy }) => {
      // Update read status in state
    });

    socket.on('notification:new', (notification) => {
      addNotification(notification);
      playNotificationSound();
      toast(notification.content);
    });

    return () => {
      if (activeChannel) {
        socket.emit('channel:leave', activeChannel.id);
      }
      socket.off('message:new');
      socket.off('message:update');
      socket.off('message:delete');
      socket.off('message:reaction');
      socket.off('typing:start');
      socket.off('typing:stop');
      socket.off('user:online');
      socket.off('user:offline');
      socket.off('user:status');
      socket.off('channel:join');
      socket.off('channel:leave');
      socket.off('dm:new');
      socket.off('dm:read');
      socket.off('notification:new');
    };
  }, [currentUser, activeChannel, activeThread, threadMessages]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChannel]);

  // Play 8-bit notification sound
  const playNotificationSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(988, audioContext.currentTime + 0.1);
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  // Channel selection
  const handleSelectChannel = (channel: any) => {
    const socket = getSocket();

    // Leave current channel
    if (activeChannel) {
      socket.emit('channel:leave', activeChannel.id);
    }

    // Join new channel
    setActiveChannel(channel);
    socket.emit('channel:join', channel.id);
    setActiveDMUser(null);
    setActiveThread(null);
  };

  // User selection for DM
  const handleSelectUser = async (user: any) => {
    setActiveDMUser(user);
    setActiveThread(null);

    // Fetch DM history
    try {
      const res = await fetch(`/api/dm/${user.id}`);
      const data = await res.json();
      setDirectMessages(user.id, data);
    } catch (error) {
      console.error('Error fetching DMs:', error);
    }
  };

  // Send message
  const handleSendMessage = async (content: string, attachments?: File[]) => {
    if (!activeChannel || !currentUser) return;

    const socket = getSocket();

    // Upload attachments first
    let uploadedFiles: any[] = [];
    if (attachments && attachments.length > 0) {
      const formData = new FormData();
      attachments.forEach((file) => formData.append('files', file));

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        uploadedFiles = data.files || [];
      } catch (error) {
        toast.error('Failed to upload files');
        return;
      }
    }

    socket.emit(
      'message:send',
      {
        content,
        channelId: activeChannel.id,
        parentId: replyTo?.id,
        attachments: uploadedFiles,
      },
      (response: any) => {
        if (response.error) {
          toast.error(response.error);
        }
      }
    );

    setReplyTo(null);
  };

  // Send DM
  const handleSendDM = (content: string) => {
    if (!activeDMUser) return;

    const socket = getSocket();
    socket.emit(
      'dm:send',
      {
        receiverId: activeDMUser.id,
        content,
      },
      (response: any) => {
        if (response.error) {
          toast.error(response.error);
        }
      }
    );
  };

  // Typing indicators
  const handleTypingStart = () => {
    if (!activeChannel) return;
    const socket = getSocket();
    socket.emit('typing:start', { channelId: activeChannel.id });
  };

  const handleTypingStop = () => {
    if (!activeChannel) return;
    const socket = getSocket();
    socket.emit('typing:stop', { channelId: activeChannel.id });
  };

  // Reactions
  const handleReact = (messageId: string, emoji: string) => {
    const socket = getSocket();
    socket.emit('message:react', { messageId, emoji });
  };

  // Edit message
  const handleEdit = (messageId: string, content: string) => {
    const socket = getSocket();
    socket.emit('message:edit', { messageId, content });
  };

  // Delete message
  const handleDelete = (messageId: string) => {
    if (!confirm('Delete this message?')) return;
    const socket = getSocket();
    socket.emit('message:delete', { messageId });
  };

  // Flag message
  const handleFlag = async (messageId: string) => {
    const reason = prompt('Reason for flagging this message:');
    if (!reason) return;

    try {
      await fetch('/api/messages/flag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, reason }),
      });
      toast.success('Message flagged for review');
    } catch (error) {
      toast.error('Failed to flag message');
    }
  };

  // Open thread
  const handleOpenThread = async (message: MessageData) => {
    setActiveThread(message);

    // Fetch thread messages
    try {
      const res = await fetch(
        `/api/channels/${activeChannel?.id}/messages?parentId=${message.id}`
      );
      const data = await res.json();
      setThreadMessages(data);
    } catch (error) {
      console.error('Error fetching thread:', error);
    }
  };

  // Send thread reply
  const handleSendThreadReply = async (content: string, attachments?: File[]) => {
    if (!activeChannel || !activeThread) return;

    const socket = getSocket();

    // Upload attachments
    let uploadedFiles: any[] = [];
    if (attachments && attachments.length > 0) {
      const formData = new FormData();
      attachments.forEach((file) => formData.append('files', file));

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        uploadedFiles = data.files || [];
      } catch (error) {
        toast.error('Failed to upload files');
        return;
      }
    }

    socket.emit(
      'message:send',
      {
        content,
        channelId: activeChannel.id,
        parentId: activeThread.id,
        attachments: uploadedFiles,
      },
      (response: any) => {
        if (response.error) {
          toast.error(response.error);
        }
      }
    );
  };

  // Mark DM as read
  const handleMarkDMRead = (dmId: string) => {
    const socket = getSocket();
    socket.emit('dm:read', dmId);
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-retro-darker">
        <div className="text-center">
          <h1 className="font-pixel text-xl text-retro-accent mb-4 animate-pulse">
            LOADING...
          </h1>
          <div className="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    );
  }

  const channelMessages = messages[activeChannel?.id || ''] || [];

  return (
    <>
      <Head>
        <title>
          {activeChannel ? `#${activeChannel.name}` : 'Community'} | RetroChat
        </title>
      </Head>

      <div className="h-screen flex bg-retro-darker">
        {/* Left Sidebar - Channels */}
        <div className="w-60 flex-shrink-0 bg-retro-dark border-r-2 border-retro-border flex flex-col">
          {/* Header */}
          <div className="p-4 border-b-2 border-retro-border">
            <h1 className="font-pixel text-sm text-retro-accent">RETROCHAT</h1>
          </div>

          {/* Channel list */}
          <div className="flex-1 overflow-y-auto py-2">
            <ChannelList
              channels={channels}
              onSelectChannel={handleSelectChannel}
            />
          </div>

          {/* User info */}
          <div className="p-3 border-t-2 border-retro-border flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-retro-gray flex items-center justify-center font-bold text-xs">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-full h-full rounded object-cover"
                />
              ) : (
                currentUser?.username[0].toUpperCase()
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-retro-text truncate">
                {currentUser?.displayName || currentUser?.username}
              </p>
              <p className="text-xs text-retro-green">Online</p>
            </div>
            {currentUser?.role === 'admin' && (
              <Link
                href="/admin/moderation"
                className="text-retro-text-secondary hover:text-retro-accent"
                title="Moderation"
              >
                ⚙️
              </Link>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {activeDMUser ? (
            // Direct Messages View
            <DirectMessages
              user={activeDMUser}
              messages={directMessages[activeDMUser.id] || []}
              onSendMessage={handleSendDM}
              onClose={() => setActiveDMUser(null)}
              onMarkRead={handleMarkDMRead}
            />
          ) : (
            // Channel View
            <>
              {/* Channel Header */}
              <div className="flex-shrink-0 p-4 border-b-2 border-retro-border flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-retro-text flex items-center gap-2">
                    <span className="text-retro-text-secondary">#</span>
                    {activeChannel?.name || 'general'}
                  </h2>
                  {activeChannel?.topic && (
                    <p className="text-sm text-retro-text-secondary">
                      {activeChannel.topic}
                    </p>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto">
                {channelMessages.length === 0 && (
                  <div className="p-8 text-center">
                    <p className="font-pixel text-xs text-retro-accent mb-2">
                      WELCOME TO #{activeChannel?.name?.toUpperCase()}
                    </p>
                    <p className="text-sm text-retro-text-secondary">
                      This is the start of the channel. Send a message to begin!
                    </p>
                  </div>
                )}

                {channelMessages.map((msg) => (
                  <Message
                    key={msg.id}
                    message={msg}
                    onReply={(m) => setReplyTo(m)}
                    onReact={handleReact}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onFlag={handleFlag}
                    onOpenThread={handleOpenThread}
                  />
                ))}

                {/* Join/Leave events */}
                {joinEvents.map((event) => (
                  <JoinMessage
                    key={event.id}
                    username={event.username}
                    type={event.type}
                  />
                ))}

                <div ref={messagesEndRef} />
              </div>

              {/* Typing indicator */}
              {activeChannel && (
                <TypingIndicator channelId={activeChannel.id} />
              )}

              {/* Message input */}
              <MessageInput
                onSendMessage={handleSendMessage}
                onTypingStart={handleTypingStart}
                onTypingStop={handleTypingStop}
                placeholder={`Message #${activeChannel?.name || 'general'}...`}
                replyTo={
                  replyTo
                    ? {
                        id: replyTo.id,
                        username: replyTo.user.username,
                        content: replyTo.content.substring(0, 50),
                      }
                    : null
                }
                onCancelReply={() => setReplyTo(null)}
              />
            </>
          )}
        </div>

        {/* Right Sidebar - Users */}
        <div className="w-60 flex-shrink-0 bg-retro-dark border-l-2 border-retro-border overflow-y-auto">
          <UserList users={onlineUsers} onSelectUser={handleSelectUser} />
        </div>

        {/* Thread Panel */}
        {activeThread && (
          <ThreadPanel
            parentMessage={activeThread}
            onClose={() => setActiveThread(null)}
            onSendReply={handleSendThreadReply}
            onReact={handleReact}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onFlag={handleFlag}
          />
        )}
      </div>
    </>
  );
}
