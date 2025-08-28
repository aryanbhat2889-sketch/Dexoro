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
    const typeOfOrder = validatedPayload.data.type;
    switch (typeOfOrder) {
      case 'long':
        await orderService.placeOrderBuy(
          validatedPayload.data as OrderSchemaType
        );
        break;

      case 'short':
        await orderService.placeOrderSell();
        break;

      default:
        throw new Error('Unknown order type');
    }

    res.status(201).json({
      msg: 'Order placed',
    });
  } catch (e) {
    if (e instanceof Error) {
      next(e);
    }
  }
};
