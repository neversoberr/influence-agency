import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/**
 * True when a database connection is configured. The marketing site is fully
 * static and does not need one; authenticated product screens degrade to a
 * demo state when it is missing.
 */
export const hasDatabase = Boolean(process.env.DATABASE_URL);

/** Run a query, returning a fallback when the database is not reachable. */
export async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDatabase) return fallback;
  try {
    return await fn();
  } catch (error) {
    console.error('[db] query failed, using fallback:', (error as Error).message);
    return fallback;
  }
}
