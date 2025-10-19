import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import prisma from './database';
import logger from './logger';

// JWT Strategy
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
};

passport.use(
  new JwtStrategy(jwtOptions, async (payload, done) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: payload.id },
        select: {
          id: true,
          username: true,
          discriminator: true,
          email: true,
          avatarUrl: true,
          status: true,
          statusMessage: true,
        },
      });

      if (user) {
        return done(null, user);
      }
      return done(null, false);
    } catch (error) {
      logger.error('JWT Strategy error:', error);
      return done(error, false);
    }
  })
);

// Google OAuth Strategy
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/oauth/google/callback',
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          let user = await prisma.user.findFirst({
            where: {
              provider: 'GOOGLE',
              providerId: profile.id,
            },
          });

          if (!user) {
            // Check if email already exists
            const existingUser = await prisma.user.findUnique({
              where: { email: profile.emails?.[0]?.value },
            });

            if (existingUser) {
              return done(null, false, { message: 'Email already registered' });
            }

            // Create new user
            const username = profile.displayName?.replace(/\s+/g, '_').toLowerCase() || 'user';
            const discriminator = Math.floor(1000 + Math.random() * 9000).toString();

            user = await prisma.user.create({
              data: {
                username,
                discriminator,
                email: profile.emails?.[0]?.value || '',
                provider: 'GOOGLE',
                providerId: profile.id,
                avatarUrl: profile.photos?.[0]?.value,
              },
            });
          }

          return done(null, user);
        } catch (error) {
          logger.error('Google OAuth error:', error);
          return done(error as Error, false);
        }
      }
    )
  );
}

// GitHub OAuth Strategy
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL || '/api/auth/oauth/github/callback',
        scope: ['user:email'],
      },
      async (accessToken: string, refreshToken: string, profile: any, done: any) => {
        try {
          let user = await prisma.user.findFirst({
            where: {
              provider: 'GITHUB',
              providerId: profile.id,
            },
          });

          if (!user) {
            const email = profile.emails?.[0]?.value;
            if (!email) {
              return done(null, false, { message: 'Email not provided by GitHub' });
            }

            const existingUser = await prisma.user.findUnique({
              where: { email },
            });

            if (existingUser) {
              return done(null, false, { message: 'Email already registered' });
            }

            const username = profile.username || 'user';
            const discriminator = Math.floor(1000 + Math.random() * 9000).toString();

            user = await prisma.user.create({
              data: {
                username,
                discriminator,
                email,
                provider: 'GITHUB',
                providerId: profile.id,
                avatarUrl: profile.photos?.[0]?.value,
              },
            });
          }

          return done(null, user);
        } catch (error) {
          logger.error('GitHub OAuth error:', error);
          return done(error, false);
        }
      }
    )
  );
}

export default passport;
