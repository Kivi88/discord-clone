// Permission bit flags
export enum Permission {
  // General permissions
  VIEW_CHANNELS = 1n << 0n,
  MANAGE_CHANNELS = 1n << 1n,
  MANAGE_ROLES = 1n << 2n,
  MANAGE_SERVER = 1n << 3n,
  CREATE_INVITE = 1n << 4n,
  CHANGE_NICKNAME = 1n << 5n,
  MANAGE_NICKNAMES = 1n << 6n,
  KICK_MEMBERS = 1n << 7n,
  BAN_MEMBERS = 1n << 8n,
  
  // Text channel permissions
  SEND_MESSAGES = 1n << 9n,
  EMBED_LINKS = 1n << 10n,
  ATTACH_FILES = 1n << 11n,
  ADD_REACTIONS = 1n << 12n,
  MENTION_EVERYONE = 1n << 13n,
  MANAGE_MESSAGES = 1n << 14n,
  READ_MESSAGE_HISTORY = 1n << 15n,
  
  // Voice channel permissions
  CONNECT = 1n << 16n,
  SPEAK = 1n << 17n,
  MUTE_MEMBERS = 1n << 18n,
  DEAFEN_MEMBERS = 1n << 19n,
  MOVE_MEMBERS = 1n << 20n,
  
  // Advanced permissions
  ADMINISTRATOR = 1n << 21n,
}

// Default permissions for new members
export const DEFAULT_PERMISSIONS = 
  Permission.VIEW_CHANNELS |
  Permission.SEND_MESSAGES |
  Permission.EMBED_LINKS |
  Permission.ATTACH_FILES |
  Permission.ADD_REACTIONS |
  Permission.READ_MESSAGE_HISTORY |
  Permission.CONNECT |
  Permission.SPEAK |
  Permission.CREATE_INVITE |
  Permission.CHANGE_NICKNAME;

// Admin permissions (all permissions)
export const ADMIN_PERMISSIONS = Permission.ADMINISTRATOR;

export class PermissionManager {
  private permissions: bigint;

  constructor(permissions: bigint = 0n) {
    this.permissions = permissions;
  }

  has(permission: Permission): boolean {
    // Administrator has all permissions
    if ((this.permissions & Permission.ADMINISTRATOR) === Permission.ADMINISTRATOR) {
      return true;
    }
    return (this.permissions & permission) === permission;
  }

  add(permission: Permission): void {
    this.permissions |= permission;
  }

  remove(permission: Permission): void {
    this.permissions &= ~permission;
  }

  toggle(permission: Permission): void {
    this.permissions ^= permission;
  }

  hasAll(...permissions: Permission[]): boolean {
    return permissions.every(p => this.has(p));
  }

  hasAny(...permissions: Permission[]): boolean {
    return permissions.some(p => this.has(p));
  }

  toNumber(): bigint {
    return this.permissions;
  }

  static fromNumber(permissions: bigint): PermissionManager {
    return new PermissionManager(permissions);
  }

  static combine(...permissions: Permission[]): bigint {
    return permissions.reduce((acc, p) => acc | p, 0n);
  }
}

// Check if user has permission in a server
export const hasServerPermission = async (
  userId: string,
  serverId: string,
  permission: Permission,
  prisma: any
): Promise<boolean> => {
  // Check if user is server owner
  const server = await prisma.server.findUnique({
    where: { id: serverId },
    select: { ownerId: true },
  });

  if (server?.ownerId === userId) {
    return true;
  }

  // Get user's roles in the server
  const member = await prisma.serverMember.findUnique({
    where: {
      serverId_userId: {
        serverId,
        userId,
      },
    },
    include: {
      roles: {
        include: {
          role: true,
        },
      },
    },
  });

  if (!member) {
    return false;
  }

  // Combine all role permissions
  let combinedPermissions = 0n;
  for (const memberRole of member.roles) {
    combinedPermissions |= memberRole.role.permissions;
  }

  const permManager = new PermissionManager(combinedPermissions);
  return permManager.has(permission);
};

// Check if user can perform action on channel
export const hasChannelPermission = async (
  userId: string,
  channelId: string,
  permission: Permission,
  prisma: any
): Promise<boolean> => {
  const channel = await prisma.channel.findUnique({
    where: { id: channelId },
    select: { serverId: true },
  });

  if (!channel) {
    return false;
  }

  return hasServerPermission(userId, channel.serverId, permission, prisma);
};
