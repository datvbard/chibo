import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { db } from '@/db';

/**
 * Session cookie name used by Better Auth
 * Exported for use in middleware route protection
 */
export const SESSION_COOKIE_NAME = 'better-auth.session_token';

/**
 * Password validation requirements
 */
export const PASSWORD_MIN_LENGTH = 8;

/**
 * Better Auth server configuration
 * Email/password authentication with Drizzle ORM adapter
 */
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
