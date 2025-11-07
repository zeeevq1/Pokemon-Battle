import cors from 'cors';
import express from 'express';
import '#db';
import cookieParser from 'cookie-parser';
import { errorHandler, notFoundHandler } from '#middlewares';
import { usersRouter } from '#routes';
import { CLIENT_BASE_URL, BACKEND_APP_USER_API_URL } from '#config';

const app = express();

app.use(
  cors({
    origin: CLIENT_BASE_URL, // for use with credentials, origin(s) need to be specified
    credentials: true, // sends and receives secure cookies
    exposedHeaders: ['WWW-Authenticate'] // needed to send the 'refresh trigger''
  })
);
app.use(express.json(), cookieParser());
app.use('/users', usersRouter);
app.use('/*splat', notFoundHandler);
app.use(errorHandler);

app.listen(BACKEND_APP_USER_API_URL, () =>
  console.log(`\x1b[34mServer listening on ${BACKEND_APP_USER_API_URL}\x1b[0m`)
);
