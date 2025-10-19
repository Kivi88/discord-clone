import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import logger from '../config/logger';
import { wsMessageLimiter, wsConnectionLimiter } from '../middleware/rateLimiter';
import prisma from '../config/database';

interface AuthSocket extends Socket {
  userId?: string;
  username?: string;
}

export const initializeSocket = (io: Server) => {
  // Authentication middleware
  io.use(async (socket: AuthSocket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];

      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any;
      
      // Rate limit check
      const canConnect = await wsConnectionLimiter.checkLimit(decoded.id);
      if (!canConnect) {
        return next(new Error('Rate limit exceeded'));
      }

      socket.userId = decoded.id;
      socket.username = decoded.username;
      next();
    } catch (error) {
      logger.error('Socket authentication error:', error);
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', async (socket: AuthSocket) => {
    logger.info(`User connected: ${socket.username} (${socket.userId})`);

    // Update user status to online
    if (socket.userId) {
      await prisma.user.update({
        where: { id: socket.userId },
        data: { status: 'ONLINE' },
      });

      // Broadcast user online status
      io.emit('user:status', {
        userId: socket.userId,
        status: 'ONLINE',
      });
    }

    // Join user's servers
    socket.on('server:join', async (serverId: string) => {
      try {
        // Verify user is member of server
        const member = await prisma.serverMember.findUnique({
          where: {
            serverId_userId: {
              serverId,
              userId: socket.userId!,
            },
          },
        });

        if (member) {
          socket.join(`server:${serverId}`);
          logger.info(`User ${socket.username} joined server ${serverId}`);
        }
      } catch (error) {
        logger.error('Error joining server:', error);
      }
    });

    // Join channel
    socket.on('channel:join', async (channelId: string) => {
      try {
        const channel = await prisma.channel.findUnique({
          where: { id: channelId },
          include: { server: true },
        });

        if (channel) {
          // Verify user has access
          const member = await prisma.serverMember.findUnique({
            where: {
              serverId_userId: {
                serverId: channel.serverId,
                userId: socket.userId!,
              },
            },
          });

          if (member) {
            socket.join(`channel:${channelId}`);
            logger.info(`User ${socket.username} joined channel ${channelId}`);
          }
        }
      } catch (error) {
        logger.error('Error joining channel:', error);
      }
    });

    // Send message
    socket.on('message:send', async (data: { channelId: string; content: string; attachments?: any[] }) => {
      try {
        // Rate limit check
        const canSend = await wsMessageLimiter.checkLimit(socket.userId!);
        if (!canSend) {
          socket.emit('error', { message: 'Rate limit exceeded' });
          return;
        }

        // Create message
        const message = await prisma.message.create({
          data: {
            channelId: data.channelId,
            authorId: socket.userId!,
            content: data.content,
            attachments: data.attachments ? JSON.stringify(data.attachments) : null,
          },
          include: {
            author: {
              select: {
                id: true,
                username: true,
                discriminator: true,
                avatarUrl: true,
                status: true,
              },
            },
          },
        });

        // Broadcast to channel
        io.to(`channel:${data.channelId}`).emit('message:new', message);
        logger.info(`Message sent by ${socket.username} in channel ${data.channelId}`);
      } catch (error) {
        logger.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing:start', (channelId: string) => {
      socket.to(`channel:${channelId}`).emit('typing:start', {
        userId: socket.userId,
        username: socket.username,
        channelId,
      });
    });

    socket.on('typing:stop', (channelId: string) => {
      socket.to(`channel:${channelId}`).emit('typing:stop', {
        userId: socket.userId,
        channelId,
      });
    });

    // Voice channel events
    socket.on('voice:join', (channelId: string) => {
      socket.join(`voice:${channelId}`);
      io.to(`voice:${channelId}`).emit('voice:user-joined', {
        userId: socket.userId,
        username: socket.username,
      });
    });

    socket.on('voice:leave', (channelId: string) => {
      socket.leave(`voice:${channelId}`);
      io.to(`voice:${channelId}`).emit('voice:user-left', {
        userId: socket.userId,
      });
    });

    // Disconnect
    socket.on('disconnect', async () => {
      logger.info(`User disconnected: ${socket.username} (${socket.userId})`);

      if (socket.userId) {
        // Update user status to offline
        await prisma.user.update({
          where: { id: socket.userId },
          data: { status: 'OFFLINE' },
        });

        // Broadcast user offline status
        io.emit('user:status', {
          userId: socket.userId,
          status: 'OFFLINE',
        });
      }
    });
  });

  logger.info('Socket.IO initialized');
};
