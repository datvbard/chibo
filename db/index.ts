import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

/**
 * Neon PostgreSQL database client
 * Uses HTTP driver for serverless compatibility (no TCP overhead)
 */
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const client = neon(databaseUrl);

export const db = drizzle({ client, schema });

// Re-export schema for convenience
export * from './schema';
