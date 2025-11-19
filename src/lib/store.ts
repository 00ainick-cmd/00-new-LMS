import { create } from 'zustand';
import { MessageData, DirectMessageData, NotificationData } from './socket';

interface User {
  id: string;
  username: string;
  email: string;
  displayName?: string;
  avatar?: string;
  status: string;
  role: string;
}

interface Channel {
  id: string;
  name: string;
  description?: string;
  topic?: string;
  isDefault: boolean;
  isArchived: boolean;
  unreadCount?: number;
}

interface OnlineUser {
  id: string;
  username: string;
  displayName?: string;
  avatar?: string;
  status: string;
}

interface TypingUser {
  id: string;
  username: string;
  timestamp: number;
}

interface ChatStore {
  // User state
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;

  // Channels
  channels: Channel[];
  setChannels: (channels: Channel[]) => void;
  activeChannel: Channel | null;
  setActiveChannel: (channel: Channel | null) => void;
  updateChannelUnread: (channelId: string, count: number) => void;

  // Messages
  messages: Record<string, MessageData[]>;
  addMessage: (channelId: string, message: MessageData) => void;
  setMessages: (channelId: string, messages: MessageData[]) => void;
  updateMessage: (channelId: string, message: MessageData) => void;
  deleteMessage: (channelId: string, messageId: string) => void;

  // Thread
  activeThread: MessageData | null;
  setActiveThread: (message: MessageData | null) => void;
  threadMessages: MessageData[];
  setThreadMessages: (messages: MessageData[]) => void;

  // Online users
  onlineUsers: OnlineUser[];
  setOnlineUsers: (users: OnlineUser[]) => void;
  addOnlineUser: (user: OnlineUser) => void;
  removeOnlineUser: (userId: string) => void;
  updateUserStatus: (userId: string, status: string) => void;

  // Typing indicators
  typingUsers: Record<string, TypingUser[]>;
  setTypingUser: (channelId: string, user: TypingUser) => void;
  removeTypingUser: (channelId: string, userId: string) => void;

  // Direct messages
  directMessages: Record<string, DirectMessageData[]>;
  addDirectMessage: (oderId: string, message: DirectMessageData) => void;
  setDirectMessages: (oderId: string, messages: DirectMessageData[]) => void;
  activeDMUser: OnlineUser | null;
  setActiveDMUser: (user: OnlineUser | null) => void;

  // Notifications
  notifications: NotificationData[];
  addNotification: (notification: NotificationData) => void;
  setNotifications: (notifications: NotificationData[]) => void;
  clearNotification: (id: string) => void;

  // UI state
  showUserList: boolean;
  toggleUserList: () => void;
  showEmojiPicker: boolean;
  setShowEmojiPicker: (show: boolean) => void;

  // Modals
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  // User state
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),

  // Channels
  channels: [],
  setChannels: (channels) => set({ channels }),
  activeChannel: null,
  setActiveChannel: (channel) => set({ activeChannel: channel }),
  updateChannelUnread: (channelId, count) => set((state) => ({
    channels: state.channels.map((ch) =>
      ch.id === channelId ? { ...ch, unreadCount: count } : ch
    ),
  })),

  // Messages
  messages: {},
  addMessage: (channelId, message) => set((state) => ({
    messages: {
      ...state.messages,
      [channelId]: [...(state.messages[channelId] || []), message],
    },
  })),
  setMessages: (channelId, messages) => set((state) => ({
    messages: {
      ...state.messages,
      [channelId]: messages,
    },
  })),
  updateMessage: (channelId, message) => set((state) => ({
    messages: {
      ...state.messages,
      [channelId]: (state.messages[channelId] || []).map((m) =>
        m.id === message.id ? message : m
      ),
    },
  })),
  deleteMessage: (channelId, messageId) => set((state) => ({
    messages: {
      ...state.messages,
      [channelId]: (state.messages[channelId] || []).filter((m) => m.id !== messageId),
    },
  })),

  // Thread
  activeThread: null,
  setActiveThread: (message) => set({ activeThread: message }),
  threadMessages: [],
  setThreadMessages: (messages) => set({ threadMessages: messages }),

  // Online users
  onlineUsers: [],
  setOnlineUsers: (users) => set({ onlineUsers: users }),
  addOnlineUser: (user) => set((state) => ({
    onlineUsers: state.onlineUsers.some((u) => u.id === user.id)
      ? state.onlineUsers
      : [...state.onlineUsers, user],
  })),
  removeOnlineUser: (userId) => set((state) => ({
    onlineUsers: state.onlineUsers.filter((u) => u.id !== userId),
  })),
  updateUserStatus: (userId, status) => set((state) => ({
    onlineUsers: state.onlineUsers.map((u) =>
      u.id === userId ? { ...u, status } : u
    ),
  })),

  // Typing indicators
  typingUsers: {},
  setTypingUser: (channelId, user) => set((state) => {
    const channelTyping = state.typingUsers[channelId] || [];
    const existing = channelTyping.find((u) => u.id === user.id);
    if (existing) {
      return {
        typingUsers: {
          ...state.typingUsers,
          [channelId]: channelTyping.map((u) =>
            u.id === user.id ? user : u
          ),
        },
      };
    }
    return {
      typingUsers: {
        ...state.typingUsers,
        [channelId]: [...channelTyping, user],
      },
    };
  }),
  removeTypingUser: (channelId, userId) => set((state) => ({
    typingUsers: {
      ...state.typingUsers,
      [channelId]: (state.typingUsers[channelId] || []).filter(
        (u) => u.id !== userId
      ),
    },
  })),

  // Direct messages
  directMessages: {},
  addDirectMessage: (oderId, message) => set((state) => ({
    directMessages: {
      ...state.directMessages,
      [oderId]: [...(state.directMessages[oderId] || []), message],
    },
  })),
  setDirectMessages: (oderId, messages) => set((state) => ({
    directMessages: {
      ...state.directMessages,
      [oderId]: messages,
    },
  })),
  activeDMUser: null,
  setActiveDMUser: (user) => set({ activeDMUser: user }),

  // Notifications
  notifications: [],
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
  })),
  setNotifications: (notifications) => set({ notifications }),
  clearNotification: (id) => set((state) => ({
    notifications: state.notifications.filter((n) => n.id !== id),
  })),

  // UI state
  showUserList: true,
  toggleUserList: () => set((state) => ({ showUserList: !state.showUserList })),
  showEmojiPicker: false,
  setShowEmojiPicker: (show) => set({ showEmojiPicker: show }),

  // Modals
  showSettings: false,
  setShowSettings: (show) => set({ showSettings: show }),
}));
