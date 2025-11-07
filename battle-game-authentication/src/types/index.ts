import { registerSchema, loginSchema, userProfileSchema, userSchema } from '#schemas';
import type { z } from 'zod/v4';

type RegisterInputDTO = z.infer<typeof registerSchema>;
type LoginInputDTO = z.infer<typeof loginSchema>;
type UserInputDTO = z.infer<typeof userSchema>;

type UserProfileSchemaDTO = z.infer<typeof userProfileSchema>;

type SuccessMsg = { message: string };

export type { RegisterInputDTO, LoginInputDTO, UserProfileSchemaDTO, UserInputDTO, SuccessMsg };
