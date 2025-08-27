import { OrderSchema, type OrderSchemaType } from '@repo/zod/schemas';
import type { NextFunction, Request, Response } from 'express';
import { orderService } from '../services/order.service';

export const orderOpen = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payload = req.body;
    const validatedPayload = OrderSchema.safeParse(payload);

    if (!validatedPayload.success) {
      res.status(400).json({
        msg: 'Invalid order',
      });
      return;
    }

    await orderService.placeOrder(
      validatedPayload.data as OrderSchemaType
    );

    res.status(201).json({
      msg: 'Order placed',
    });
  } catch (e) {
    console.log(e);
    if (e instanceof Error) {
      next(e);
    }
  }
};
