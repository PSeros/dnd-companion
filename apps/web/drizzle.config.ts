import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/infrastructure/db/schema/index.ts',
  out: './drizzle',
  dbCredentials: {
    // Migrationen lieber ohne Connection-Pooler (Neon stellt die direkte Adresse als DATABASE_URL_UNPOOLED bereit).
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.DATABASE_URL ??
      'postgres://companion:companion@localhost:5432/companion',
  },
  strict: true,
});
