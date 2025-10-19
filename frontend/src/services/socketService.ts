import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:5000';

class SocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect() {
    const token = useAuthStore.getState().accessToken;

    if (!token) {
      console.error('No access token available');
      return;
    }

    this.socket = io(WS_URL, {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('WebSocket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.reconnectAttempts++;

      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('Max reconnection attempts reached');
        this.disconnect();
      }
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  emit(event: string, data: any) {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }

  on(event: string, callback: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event: string, callback?: (...args: any[]) => void) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  // Channel methods
  joinServer(serverId: string) {
    this.emit('server:join', serverId);
  }

  joinChannel(channelId: string) {
    this.emit('channel:join', channelId);
  }

  sendMessage(channelId: string, content: string, attachments?: any[]) {
    this.emit('message:send', { channelId, content, attachments });
  }

  startTyping(channelId: string) {
    this.emit('typing:start', channelId);
  }

  stopTyping(channelId: string) {
    this.emit('typing:stop', channelId);
  }

  // Voice methods
  joinVoiceChannel(channelId: string) {
    this.emit('voice:join', channelId);
  }

  leaveVoiceChannel(channelId: string) {
    this.emit('voice:leave', channelId);
  }
}

export const socketService = new SocketService();
