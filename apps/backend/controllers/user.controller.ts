import {
  SigninInputSchema,
  SignupInputSchema,
  type SigninInputType,
  type SignupInputType,
} from '@repo/zod/schemas';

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

    res.status(201).json({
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

export const userSignin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.body;
    const validatedPayload = SigninInputSchema.safeParse(payload);

    if (!validatedPayload.success) {
      res.status(400).json({
        msg: 'Invalid inputs',
      });
      return;
    }

    const token = await userService.getUser(
      validatedPayload.data as SigninInputType
    );

    res.status(200).json({
      token,
    });
  } catch (e) {
    if (e instanceof Error) {
      if (e.message.includes('does not exist')) {
        res.status(403).json({
          msg: 'User does not exist',
        });
        return;
      } else {
        next(e);
      }
    }
  }
};
export const getUserBalance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.body;
    const validatedPayload = SigninInputSchema.safeParse(payload);

    if (!validatedPayload.success) {
      res.status(400).json({
        msg: 'Invalid inputs',
      });
      return;
    }

    const balance = await userService.getUserBalance(
      validatedPayload.data as SigninInputType
    );

    res.status(200).json({
      balance,
    });
  } catch (e) {
    if (e instanceof Error) {
      if (e.message.includes('does not exist')) {
        res.status(403).json({
          msg: 'User does not exist',
        });
        return;
      } else if (e.message.includes('Incorrect')) {
        res.status(403).json({
          msg: 'Incorrect password',
        });
        return;
      } else {
        next(e);
      }
    }
  }
};
