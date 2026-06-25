import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  ACCESS_TOKEN_SECRET: z.string().optional(),
  REFRESH_TOKEN_SECRET: z.string().optional(),
  JWT_ACCESS_SECRET: z.string().optional(),
  JWT_REFRESH_SECRET: z.string().optional(),
  PORT: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.warn('Environment validation warnings:', parsed.error.flatten().fieldErrors);
}

export const env = {
  DATABASE_URL: process.env.DATABASE_URL!,
  ACCESS_TOKEN_SECRET:
    process.env.ACCESS_TOKEN_SECRET || process.env.JWT_ACCESS_SECRET || 'access_secret',
  REFRESH_TOKEN_SECRET:
    process.env.REFRESH_TOKEN_SECRET || process.env.JWT_REFRESH_SECRET || 'refresh_secret',
  PORT: Number(process.env.PORT || 4000),
};
