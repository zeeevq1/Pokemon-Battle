declare global {
  type User = {
    _id: string;
    createdAt: string;
    __v: number;
    email: string;
    firstName?: string;
    lastName?: string;
    score: { wins: number; losses: number };
    points: number;
  };

  type LoginData = {
    email: string;
    password: string;
  };

  type RegisterData = {
    firstName: string;
    lastName: string;
    confirmPassword: string;
  } & LoginData;

  type AuthorizContextType = {
    checkSession: boolean;
    signedIn: boolean;
    user: User | null;
    handleSignIn: ({ email, password }: LoginData) => Promise<void>;
    handleSignOut: () => Promise<void>;
    handleRegister: ({
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    }: RegisterData) => Promise<void>;
  };

  type UserContextType = {
    checkSession: boolean;
    signedIn: boolean;
    user: User | null;
    handleSignIn: ({ email, password }: LoginData) => Promise<void>;
    handleSignOut: () => Promise<void>;
    handleRegister: ({
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    }: RegisterData) => Promise<void>;
  };

  type SuccessRes = { message: string };
}
