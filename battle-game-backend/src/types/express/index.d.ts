import { userSchema, postSchema, signInSchema } from '#schemas';
import { z } from 'zod/v4';
import { User } from '#models';

declare global {
  type UserRequestBody = z.infer<typeof userSchema>;
  type SignInRequestBody = z.infer<typeof signInSchema>;

  type SanitizedBody = UserRequestBody | SignInRequestBody;

  namespace Express {
    export interface Request {
      sanitQuery?: object;
      user?: {
        id: string;
        roles: string[];
      };
      currentUser?: InstanceType<typeof User>;
    }
  }
}
export {};
