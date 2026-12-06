import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * True when a database connection is configured. The marketing site is fully
 * static and does not need one; authenticated product screens degrade to a
 * demo state when it is missing.
 */
export const hasDatabase = Boolean(process.env.DATABASE_URL);

/**
 * The client is only constructed when a database is configured, and a failure to
 * initialise (for example an ungenerated client in a preview build) degrades to
 * `null` instead of taking the whole app down. Every consumer reads through
 * `safeQuery`, which already falls back when `hasDatabase` is false.
 */
function createClient(): PrismaClient | null {
  if (!hasDatabase) return null;
  try {
    return new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
    });
  } catch (error) {
    console.error('[db] client unavailable, running without a database:', (error as Error).message);
    return null;
  }
}

export const prisma = (globalForPrisma.prisma ?? createClient()) as PrismaClient;

if (process.env.NODE_ENV !== 'production' && prisma) globalForPrisma.prisma = prisma;

/** Run a query, returning a fallback when the database is not reachable. */
export async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDatabase || !prisma) return fallback;
  try {
    return await fn();
  } catch (error) {
    console.error('[db] query failed, using fallback:', (error as Error).message);
    return fallback;
  }
}
