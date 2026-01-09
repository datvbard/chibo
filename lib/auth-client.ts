'use client';

import { createAuthClient } from 'better-auth/react';

/**
 * Better Auth client for frontend authentication
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
});

export const { signIn, signUp, signOut, useSession } = authClient;
