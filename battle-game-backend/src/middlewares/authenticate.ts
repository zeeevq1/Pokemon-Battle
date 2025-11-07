import type { RequestHandler } from 'express';
import { ACCESS_JWT_SECRET } from '#config';
import jwt from 'jsonwebtoken';

const authenticate: RequestHandler = (request, response, next) => {
  const { accessToken } = request.cookies;

  if (!accessToken) throw new Error('Acces token is  required', { cause: { status: 401 } });
  try {
    const decodedAccesToken = jwt.verify(accessToken, ACCESS_JWT_SECRET) as jwt.JwtPayload;
    // console.log(decodedAccesToken.sub);
    if (!decodedAccesToken.sub) throw new Error('Invalid acces token', { cause: { status: 403 } });

    const user = {
      id: decodedAccesToken.sub,
      roles: decodedAccesToken.roles
    };

    request.user = user;
    // console.log(user);
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      next(new Error('Expired access token', { cause: { status: 401, code: 'ACCESS_TOKEN_EXPIRED' } }));
    } else {
      next(new Error('Invalid access token', { cause: { status: 401 } }));
    }
  }
};

export default authenticate;
