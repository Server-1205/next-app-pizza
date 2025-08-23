// Проверка критически важных переменных окружения
export function checkEnvironmentVariables() {
  const requiredVars = {
    DATABASE_URL: process.env.DATABASE_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  };

  const missingVars = Object.entries(requiredVars)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingVars.length > 0) {
    console.error("Missing required environment variables:", missingVars);

    // В продакшене останавливаем выполнение
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        `Missing required environment variables: ${missingVars.join(", ")}`,
      );
    }
  }

  // Предупреждение для небезопасных значений
  if (
    process.env.NEXTAUTH_SECRET ===
    "super-secret-nextauth-key-for-production-2024"
  ) {
    console.warn(
      "WARNING: Using default NEXTAUTH_SECRET! Change this in production!",
    );
  }

  return true;
}
