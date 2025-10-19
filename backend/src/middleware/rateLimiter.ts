import rateLimit from 'express-rate-limit';
import redis from '../config/redis';

// General API rate limiter
export const apiLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict rate limiter for auth endpoints
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: 'Too many authentication attempts, please try again later.',
  skipSuccessfulRequests: true,
});

// Message rate limiter
export const messageLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20,
  message: 'Too many messages sent, please slow down.',
});

// File upload rate limiter
export const uploadLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: 'Too many file uploads, please try again later.',
});

// Redis-based rate limiter for WebSocket
export class WebSocketRateLimiter {
  private prefix: string;
  private windowMs: number;
  private maxRequests: number;

  constructor(prefix: string, windowMs: number, maxRequests: number) {
    this.prefix = prefix;
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  async checkLimit(identifier: string): Promise<boolean> {
    const key = `${this.prefix}:${identifier}`;
    const current = await redis.incr(key);

    if (current === 1) {
      await redis.pexpire(key, this.windowMs);
    }

    return current <= this.maxRequests;
  }

  async getRemainingRequests(identifier: string): Promise<number> {
    const key = `${this.prefix}:${identifier}`;
    const current = await redis.get(key);
    const used = current ? parseInt(current) : 0;
    return Math.max(0, this.maxRequests - used);
  }
}

// WebSocket message rate limiter
export const wsMessageLimiter = new WebSocketRateLimiter('ws:message', 60000, 30);

// WebSocket connection rate limiter
export const wsConnectionLimiter = new WebSocketRateLimiter('ws:connection', 60000, 10);
