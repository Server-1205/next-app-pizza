import { PrismaClient } from "@prisma/client";
import { checkEnvironmentVariables } from "@/lib/env-check";

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

// Проверяем переменные окружения при запуске
checkEnvironmentVariables();

// Проверяем наличие DATABASE_URL
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in environment variables");
}

let prisma: PrismaClient;

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient({
    log: ["error"],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  });
} else {
  if (!global.__prisma) {
    global.__prisma = new PrismaClient({
      log: ["query", "error", "warn"],
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
  }
  prisma = global.__prisma;
}

// Функция для безопасного подключения
async function connectWithRetry(retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await prisma.$connect();
      console.log("Successfully connected to database");
      return;
    } catch (error) {
      console.error(`Database connection attempt ${i + 1} failed:`, error);
      if (i === retries - 1) {
        console.error("All database connection attempts failed");
        throw error;
      }
      // Ждем перед повторной попыткой
      await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}

// Подключаемся к базе данных
if (process.env.NODE_ENV === "production") {
  connectWithRetry().catch(console.error);
}

export { prisma };
