declare global {
  namespace Express {
    export interface Request {
      sanitQuery?: object;
    }
  }
}
export {};
