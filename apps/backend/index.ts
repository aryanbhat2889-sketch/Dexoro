import { SignupInputSchema } from '@repo/zod/schemas';
import { Users } from './users';
import express, { type Request, type Response } from 'express';
import { errorHandler } from './utils/error';
import { userRouter } from './routes/user.routes';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/v1/user', userRouter);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.use(errorHandler);
