import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000', {
      path: '/api/socket',
      addTrailingSlash: false,
    });
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Socket event types
export interface ServerToClientEvents {
  // Messages
  'message:new': (message: MessageData) => void;
  'message:update': (message: MessageData) => void;
  'message:delete': (data: { messageId: string; channelId: string }) => void;
  'message:reaction': (data: ReactionData) => void;

  // Typing
  'typing:start': (data: TypingData) => void;
  'typing:stop': (data: TypingData) => void;

  // Users
  'user:online': (data: { userId: string; username: string }) => void;
  'user:offline': (data: { userId: string; username: string }) => void;
  'user:status': (data: { userId: string; status: string }) => void;

  // Channel
  'channel:join': (data: { userId: string; username: string; channelId: string }) => void;
  'channel:leave': (data: { userId: string; username: string; channelId: string }) => void;

  // Direct messages
  'dm:new': (message: DirectMessageData) => void;
  'dm:read': (data: { dmId: string; readBy: string }) => void;

  // Notifications
  'notification:new': (notification: NotificationData) => void;

  // System
  'error': (error: { message: string }) => void;
}

export interface ClientToServerEvents {
  // Messages
  'message:send': (data: SendMessageData, callback?: (response: any) => void) => void;
  'message:edit': (data: { messageId: string; content: string }) => void;
  'message:delete': (data: { messageId: string }) => void;
  'message:react': (data: { messageId: string; emoji: string }) => void;

  // Typing
  'typing:start': (data: { channelId: string }) => void;
  'typing:stop': (data: { channelId: string }) => void;

  // Channel
  'channel:join': (channelId: string) => void;
  'channel:leave': (channelId: string) => void;

  // Direct messages
  'dm:send': (data: { receiverId: string; content: string }, callback?: (response: any) => void) => void;
  'dm:read': (dmId: string) => void;

  // User
  'user:status': (status: string) => void;
}

// Data types
export interface MessageData {
  id: string;
  content: string;
  userId: string;
  channelId: string;
  parentId?: string;
  isEdited: boolean;
  createdAt: string;
  user: {
    id: string;
    username: string;
    displayName?: string;
    avatar?: string;
  };
  reactions?: Array<{
    emoji: string;
    count: number;
    users: string[];
  }>;
  attachments?: Array<{
    id: string;
    filename: string;
    fileType: string;
    url: string;
  }>;
  replyCount?: number;
}

export interface SendMessageData {
  content: string;
  channelId: string;
  parentId?: string;
  attachments?: Array<{
    filename: string;
    fileType: string;
    url: string;
    fileSize: number;
  }>;
}

export interface TypingData {
  userId: string;
  username: string;
  channelId: string;
}

export interface ReactionData {
  messageId: string;
  emoji: string;
  userId: string;
  action: 'add' | 'remove';
}

export interface DirectMessageData {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  isRead: boolean;
  createdAt: string;
  sender: {
    id: string;
    username: string;
    displayName?: string;
    avatar?: string;
  };
}

export interface NotificationData {
  id: string;
  type: string;
  title: string;
  content: string;
  link?: string;
  createdAt: string;
}
