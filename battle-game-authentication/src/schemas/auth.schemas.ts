import { z } from 'zod/v4';
import { dbEntrySchema } from './shared.ts';

const emailError = 'Please provide a valid email address.';
const emailSchema = z.string({ error: emailError }).trim().email({ error: emailError });

const basePasswordSchema = z
  .string({ error: 'Password must be a string' })
  .min(8, { error: 'Password must be at least 12 characters.' })
  .max(20, { error: 'The length of this Password is excessive.' });

const scoreSchema = z
  .object({
    wins: z.coerce.number().min(0).default(0),
    losses: z.coerce.number().min(0).default(0)
  })
  .optional()
  .nullish();

export const registerSchema = z
  .object(
    {
      email: emailSchema,
      password: basePasswordSchema
        .regex(/[a-z]/, { error: 'Password must include at least one lowercase letter.' })
        .regex(/[A-Z]/, { error: 'Password must include at least one uppercase letter.' })
        .regex(/[0-9]/, { error: 'Password must include at least one number.' })
        .regex(/[!@#$%^&*()_+\-=\[\]{}|;:'",.<>/?`~]/, {
          error: 'Password must include at least one special character'
        }),
      confirmPassword: z.string(),
      firstName: z.string().min(1).max(50).optional(),
      lastName: z.string().min(1).max(50).optional(),
      roles: z.string().min(1).max(50).default('user'),
      points: z.coerce.number().min(0).default(0).optional(),
      score: scoreSchema
    },
    { error: 'Please provide a valid email and a secure password.' }
  )
  .strict()
  .refine(data => data.password === data.confirmPassword, { error: "Passwords don't match" });

export const loginSchema = z.object({
  email: emailSchema,
  password: basePasswordSchema
});

export const userSchema = registerSchema.omit({ confirmPassword: true });

export const userProfileSchema = z.strictObject({
  ...dbEntrySchema.shape,
  ...userSchema.shape
});
