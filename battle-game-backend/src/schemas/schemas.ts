import { z } from 'zod/v4';
import { dbEntrySchema } from './shared.ts';

export const scoreSchema = z
  .strictObject({
    wins: z.coerce.number().min(0).default(0),
    losses: z.coerce.number().min(0).default(0)
  })
  .optional()
  .nullish();

export const userInputSchema = z.strictObject({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string(),
  password: z.string().min(8).max(520),
  roles: z.string().min(1).max(50).default('user'),
  points: z.coerce.number().min(0).default(0).optional().nullish(),
  score: scoreSchema
});

export const userSchema = z.strictObject({
  ...userInputSchema.shape,
  ...dbEntrySchema.shape
});

export const signInSchema = z.strictObject({
  email: z.string(),
  password: z.string().min(8).max(12)
});
