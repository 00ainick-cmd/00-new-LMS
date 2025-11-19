import { Server as NetServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { NextApiRequest, NextApiResponse } from 'next';
import prisma from '@/lib/prisma';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface SocketServer extends NetServer {
  io?: SocketIOServer;
}

interface SocketApiResponse extends NextApiResponse {
  socket: {
    server: SocketServer;
  };
}

const onlineUsers = new Map<string, { socketId: string; username: string }>();

export default async function handler(
  req: NextApiRequest,
  res: SocketApiResponse
) {
  if (res.socket.server.io) {
    console.log('Socket.io already running');
    res.end();
    return;
  }

  console.log('Starting Socket.io server...');

  const io = new SocketIOServer(res.socket.server, {
    path: '/api/socket',
    addTrailingSlash: false,
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
    },
  });

  res.socket.server.io = io;

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    let currentUserId: string | null = null;

    // User authentication
    socket.on('auth', async (userId: string) => {
      currentUserId = userId;
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, username: true, displayName: true, avatar: true },
      });

      if (user) {
        onlineUsers.set(userId, { socketId: socket.id, username: user.username });

        // Update user status
        await prisma.user.update({
          where: { id: userId },
          data: { status: 'online', lastSeen: new Date() },
        });

        // Broadcast user online status
        socket.broadcast.emit('user:online', {
          userId: user.id,
          username: user.username,
        });

        // Send current online users to the new user
        const onlineUsersList = Array.from(onlineUsers.entries()).map(([id, data]) => ({
          id,
          username: data.username,
        }));
        socket.emit('users:online', onlineUsersList);
      }
    });

    // Join channel
    socket.on('channel:join', async (channelId: string) => {
      socket.join(channelId);

      if (currentUserId) {
        const user = await prisma.user.findUnique({
          where: { id: currentUserId },
          select: { username: true, displayName: true },
        });

        if (user) {
          // Broadcast join message
          socket.to(channelId).emit('channel:join', {
            userId: currentUserId,
            username: user.displayName || user.username,
            channelId,
          });
        }
      }
    });

    // Leave channel
    socket.on('channel:leave', (channelId: string) => {
      socket.leave(channelId);

      if (currentUserId) {
        socket.to(channelId).emit('channel:leave', {
          userId: currentUserId,
          channelId,
        });
      }
    });

    // Send message
    socket.on('message:send', async (data, callback) => {
      try {
        if (!currentUserId) {
          callback?.({ error: 'Not authenticated' });
          return;
        }

        // Check if user is muted
        const user = await prisma.user.findUnique({
          where: { id: currentUserId },
          select: { isMuted: true, mutedUntil: true, username: true, displayName: true, avatar: true },
        });

        if (user?.isMuted) {
          if (user.mutedUntil && new Date() < user.mutedUntil) {
            callback?.({ error: 'You are muted' });
            return;
          }
        }

        // Check word filters
        const filters = await prisma.wordFilter.findMany({
          where: { isActive: true },
        });

        let content = data.content;
        for (const filter of filters) {
          if (filter.action === 'block' && content.toLowerCase().includes(filter.word.toLowerCase())) {
            callback?.({ error: 'Message contains blocked content' });
            return;
          }
          if (filter.action === 'replace' && filter.replacement) {
            content = content.replace(
              new RegExp(filter.word, 'gi'),
              filter.replacement
            );
          }
        }

        // Detect code blocks
        const hasCode = content.includes('```');
        let codeLanguage = null;
        if (hasCode) {
          const match = content.match(/```(\w+)/);
          codeLanguage = match ? match[1] : null;
        }

        // Create message
        const message = await prisma.message.create({
          data: {
            content,
            userId: currentUserId,
            channelId: data.channelId,
            parentId: data.parentId,
            hasCode,
            codeLanguage,
          },
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatar: true,
              },
            },
          },
        });

        // Create attachments if any
        if (data.attachments?.length) {
          for (const attachment of data.attachments) {
            await prisma.attachment.create({
              data: {
                messageId: message.id,
                filename: attachment.filename,
                fileType: attachment.fileType,
                url: attachment.url,
                fileSize: attachment.fileSize,
              },
            });
          }
        }

        // Parse mentions
        const mentionRegex = /@(\w+)/g;
        const mentions = content.match(mentionRegex);
        if (mentions) {
          for (const mention of mentions) {
            const username = mention.substring(1);
            const mentionedUser = await prisma.user.findUnique({
              where: { username },
            });

            if (mentionedUser) {
              await prisma.mention.create({
                data: {
                  messageId: message.id,
                  userId: mentionedUser.id,
                },
              });

              // Create notification
              await prisma.notification.create({
                data: {
                  userId: mentionedUser.id,
                  type: 'mention',
                  title: 'New Mention',
                  content: `${user?.displayName || user?.username} mentioned you`,
                  link: `/community?channel=${data.channelId}&message=${message.id}`,
                },
              });

              // Send real-time notification
              const mentionedSocket = onlineUsers.get(mentionedUser.id);
              if (mentionedSocket) {
                io.to(mentionedSocket.socketId).emit('notification:new', {
                  id: message.id,
                  type: 'mention',
                  title: 'New Mention',
                  content: `${user?.displayName || user?.username} mentioned you`,
                });
              }
            }
          }
        }

        // Get full message with attachments
        const fullMessage = await prisma.message.findUnique({
          where: { id: message.id },
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatar: true,
              },
            },
            attachments: true,
            reactions: true,
          },
        });

        // Broadcast message to channel
        io.to(data.channelId).emit('message:new', fullMessage);
        callback?.({ success: true, message: fullMessage });
      } catch (error) {
        console.error('Error sending message:', error);
        callback?.({ error: 'Failed to send message' });
      }
    });

    // Edit message
    socket.on('message:edit', async (data) => {
      try {
        if (!currentUserId) return;

        const message = await prisma.message.findUnique({
          where: { id: data.messageId },
        });

        if (!message || message.userId !== currentUserId) return;

        // Save edit history
        await prisma.messageEdit.create({
          data: {
            messageId: message.id,
            userId: currentUserId,
            oldContent: message.content,
            newContent: data.content,
          },
        });

        // Update message
        const updatedMessage = await prisma.message.update({
          where: { id: data.messageId },
          data: {
            content: data.content,
            isEdited: true,
          },
          include: {
            user: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatar: true,
              },
            },
            attachments: true,
            reactions: true,
          },
        });

        io.to(message.channelId).emit('message:update', updatedMessage);
      } catch (error) {
        console.error('Error editing message:', error);
      }
    });

    // Delete message
    socket.on('message:delete', async (data) => {
      try {
        if (!currentUserId) return;

        const message = await prisma.message.findUnique({
          where: { id: data.messageId },
        });

        if (!message) return;

        // Check if user owns message or is admin/mod
        const user = await prisma.user.findUnique({
          where: { id: currentUserId },
        });

        if (message.userId !== currentUserId &&
            !['admin', 'moderator'].includes(user?.role || '')) {
          return;
        }

        await prisma.message.update({
          where: { id: data.messageId },
          data: { isDeleted: true },
        });

        io.to(message.channelId).emit('message:delete', {
          messageId: data.messageId,
          channelId: message.channelId,
        });
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    });

    // React to message
    socket.on('message:react', async (data) => {
      try {
        if (!currentUserId) return;

        const existing = await prisma.reaction.findUnique({
          where: {
            userId_messageId_emoji: {
              userId: currentUserId,
              messageId: data.messageId,
              emoji: data.emoji,
            },
          },
        });

        const message = await prisma.message.findUnique({
          where: { id: data.messageId },
        });

        if (!message) return;

        if (existing) {
          // Remove reaction
          await prisma.reaction.delete({
            where: { id: existing.id },
          });

          io.to(message.channelId).emit('message:reaction', {
            messageId: data.messageId,
            emoji: data.emoji,
            userId: currentUserId,
            action: 'remove',
          });
        } else {
          // Add reaction
          await prisma.reaction.create({
            data: {
              emoji: data.emoji,
              userId: currentUserId,
              messageId: data.messageId,
            },
          });

          io.to(message.channelId).emit('message:reaction', {
            messageId: data.messageId,
            emoji: data.emoji,
            userId: currentUserId,
            action: 'add',
          });

          // Notify message owner
          if (message.userId !== currentUserId) {
            const reactor = await prisma.user.findUnique({
              where: { id: currentUserId },
            });

            await prisma.notification.create({
              data: {
                userId: message.userId,
                type: 'reaction',
                title: 'New Reaction',
                content: `${reactor?.displayName || reactor?.username} reacted with ${data.emoji}`,
                link: `/community?channel=${message.channelId}&message=${message.id}`,
              },
            });
          }
        }
      } catch (error) {
        console.error('Error reacting to message:', error);
      }
    });

    // Typing indicators
    socket.on('typing:start', async (data) => {
      if (!currentUserId) return;

      const user = await prisma.user.findUnique({
        where: { id: currentUserId },
        select: { username: true },
      });

      if (user) {
        socket.to(data.channelId).emit('typing:start', {
          userId: currentUserId,
          username: user.username,
          channelId: data.channelId,
        });
      }
    });

    socket.on('typing:stop', (data) => {
      if (!currentUserId) return;

      socket.to(data.channelId).emit('typing:stop', {
        userId: currentUserId,
        username: '',
        channelId: data.channelId,
      });
    });

    // Direct messages
    socket.on('dm:send', async (data, callback) => {
      try {
        if (!currentUserId) {
          callback?.({ error: 'Not authenticated' });
          return;
        }

        const dm = await prisma.directMessage.create({
          data: {
            content: data.content,
            senderId: currentUserId,
            receiverId: data.receiverId,
          },
          include: {
            sender: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatar: true,
              },
            },
          },
        });

        // Send to receiver if online
        const receiverSocket = onlineUsers.get(data.receiverId);
        if (receiverSocket) {
          io.to(receiverSocket.socketId).emit('dm:new', dm);
        }

        // Send back to sender
        socket.emit('dm:new', dm);

        // Create notification
        const sender = await prisma.user.findUnique({
          where: { id: currentUserId },
        });

        await prisma.notification.create({
          data: {
            userId: data.receiverId,
            type: 'dm',
            title: 'New Direct Message',
            content: `${sender?.displayName || sender?.username} sent you a message`,
            link: `/community?dm=${currentUserId}`,
          },
        });

        callback?.({ success: true, message: dm });
      } catch (error) {
        console.error('Error sending DM:', error);
        callback?.({ error: 'Failed to send message' });
      }
    });

    // Mark DM as read
    socket.on('dm:read', async (dmId) => {
      try {
        if (!currentUserId) return;

        await prisma.directMessage.update({
          where: { id: dmId },
          data: { isRead: true },
        });

        await prisma.readReceipt.upsert({
          where: {
            dmId_userId: {
              dmId,
              userId: currentUserId,
            },
          },
          update: { readAt: new Date() },
          create: {
            dmId,
            userId: currentUserId,
          },
        });

        const dm = await prisma.directMessage.findUnique({
          where: { id: dmId },
        });

        if (dm) {
          const senderSocket = onlineUsers.get(dm.senderId);
          if (senderSocket) {
            io.to(senderSocket.socketId).emit('dm:read', {
              dmId,
              readBy: currentUserId,
            });
          }
        }
      } catch (error) {
        console.error('Error marking DM as read:', error);
      }
    });

    // User status update
    socket.on('user:status', async (status) => {
      if (!currentUserId) return;

      await prisma.user.update({
        where: { id: currentUserId },
        data: { status },
      });

      io.emit('user:status', { userId: currentUserId, status });
    });

    // Disconnect
    socket.on('disconnect', async () => {
      console.log('Client disconnected:', socket.id);

      if (currentUserId) {
        onlineUsers.delete(currentUserId);

        await prisma.user.update({
          where: { id: currentUserId },
          data: { status: 'offline', lastSeen: new Date() },
        });

        socket.broadcast.emit('user:offline', {
          userId: currentUserId,
          username: '',
        });
      }
    });
  });

  console.log('Socket.io server started');
  res.end();
}
