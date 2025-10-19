export interface User {
  id: string;
  username: string;
  discriminator: string;
  email: string;
  avatarUrl?: string | null;
  status: UserStatus;
  statusMessage?: string | null;
  createdAt?: string;
}

export type UserStatus = 'ONLINE' | 'IDLE' | 'DND' | 'INVISIBLE' | 'OFFLINE';

export interface Server {
  id: string;
  name: string;
  icon?: string | null;
  description?: string | null;
  ownerId: string;
  createdAt: string;
  channels?: Channel[];
  members?: ServerMember[];
}

export interface Channel {
  id: string;
  serverId: string;
  name: string;
  type: ChannelType;
  topic?: string | null;
  position: number;
  createdAt: string;
}

export type ChannelType = 'TEXT' | 'VOICE' | 'ANNOUNCEMENT';

export interface Message {
  id: string;
  channelId: string;
  authorId: string;
  author: User;
  content: string;
  attachments?: Attachment[];
  mentions?: string[];
  edited: boolean;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  reactions?: Reaction[];
}

export interface Attachment {
  id: string;
  filename: string;
  url: string;
  size: number;
  contentType: string;
}

export interface Reaction {
  id: string;
  messageId: string;
  userId: string;
  emoji: string;
  createdAt: string;
}

export interface ServerMember {
  id: string;
  serverId: string;
  userId: string;
  user: User;
  nickname?: string | null;
  roles?: Role[];
  joinedAt: string;
}

export interface Role {
  id: string;
  serverId: string;
  name: string;
  color?: string | null;
  position: number;
  permissions: string;
  mentionable: boolean;
  createdAt: string;
}

export interface DirectMessage {
  id: string;
  senderId: string;
  sender: User;
  receiverId: string;
  content: string;
  attachments?: Attachment[];
  read: boolean;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface ApiError {
  error: string;
  details?: any;
}
