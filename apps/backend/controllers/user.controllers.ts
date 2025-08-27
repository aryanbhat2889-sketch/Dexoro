import {
  SignupInputSchema,
  type SignupInputType,
} from '@repo/zod/schemas';
import { Users } from '../users';
import type { NextFunction, Request, Response } from 'express';
import { userService } from '../services/user.service';

export const userSignup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.body;
    const validatedPayload = SignupInputSchema.safeParse(payload);

    if (!validatedPayload.success) {
      res.status(400).json({
        msg: 'Invalid inputs',
      });
      return;
    }

    await userService.addUser(
      validatedPayload.data as SignupInputType
    );

    res.status(200).json({
      msg: 'User created',
    });
  } catch (e) {
    if (e instanceof Error) {
      if (e.message.includes('already in use')) {
        res.status(409).json({
          msg: 'User already exists',
        });
        return;
      } else {
        next(e);
      }
    }
  }
};
