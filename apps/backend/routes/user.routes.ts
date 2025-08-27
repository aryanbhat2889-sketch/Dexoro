import { Router } from 'express';
import { userSignup } from '../controllers/user.controllers';

export const userRouter = Router();

userRouter.post('/signup', userSignup);
