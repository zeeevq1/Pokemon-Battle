import { z } from 'zod/v4';

const envSchema = z.object({
  MONGO_URI: z.url({ protocol: /mongodb/ }),
  DB_NAME: z.string(),

  BACKEND_APP_USER_API_URL: z.url().default('http://localhost:4000'),
  ACCESS_JWT_SECRET: z
    .string({
      error: 'ACCESS_JWT_SECRET is required and must be at least 64 characters long'
    })
    .min(64),
  CLIENT_BASE_URL: z.url().default('http://localhost:5173')
});

const { success, data, error } = envSchema.safeParse(process.env);

if (!success) {
  console.error(`\x1b[31mInvalid environment variables:\n', ${z.prettifyError(error)}\x1b[0m`);
  process.exit(1);
}

export const { ACCESS_JWT_SECRET, DB_NAME, CLIENT_BASE_URL, MONGO_URI, BACKEND_APP_USER_API_URL } = data;
