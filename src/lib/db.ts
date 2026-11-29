import { PrismaClient } from '@prisma/client'

// Fallback to local SQLite file if DATABASE_URL is not provided by the environment
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./db/custom.db';
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['warn', 'error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
