import { SignupInputSchema } from '@repo/zod/schemas';
import { Users } from './users';
import express, { type Request, type Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/signup', (req: Request, res: Response) => {
  const payload = req.body;
  const validatedPayload = SignupInputSchema.safeParse(payload);

  if (!validatedPayload.success) {
    res.status(400).json({
      msg: 'Invalid inputs',
    });
    return;
  }

  const userInstance = Users.getInstance();
  const users = userInstance.getUsers();

  const isUser = users.find(
    (user) => user.id === validatedPayload.data.id
  );

  if (isUser) {
    res.status(409).json({
      msg: 'User already exists',
    });
    return;
  }

  userInstance.addUser(validatedPayload.data);

  res.status(200).json({
    msg: 'User created',
  });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
