import { Router } from 'express';
import {
  getUserBalance,
  userSignin,
  userSignup,
} from '../controllers/user.controllers';

export const userRouter = Router();

userRouter.post('/signup', userSignup);
userRouter.post('/signin', userSignin);
userRouter.get('/balance', getUserBalance);
