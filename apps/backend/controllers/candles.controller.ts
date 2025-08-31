import { CandleSchema } from '@repo/zod/schemas';
import type { NextFunction, Request, Response } from 'express';
import { candleService } from '../services/candle.service';

export const getCandles = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.query;

    const validatedPayload = CandleSchema.safeParse(payload);

    if (!validatedPayload.success) {
      res.status(400).json({
        msg: 'Incorrect url',
      });
      return;
    }

    const candleData = await candleService.getCandleData(
      validatedPayload.data
    );

    res.status(200).json({
      prices_data: candleData,
    });
  } catch (e) {
    if (e instanceof Error) {
      next(e);
    }
  }
};
