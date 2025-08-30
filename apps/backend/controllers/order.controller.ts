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
        msg: 'Incorrect inputs',
      });
      return;
    }
    const typeOfOrder = validatedPayload.data.type;
    const userId = req.user?._id || '';

    let orderId;

    switch (typeOfOrder) {
      case 'buy':
        orderId = await orderService.placeBuyOrder(
          validatedPayload.data as OrderSchemaType,
          userId
        );
        break;

      case 'sell':
        await orderService.placeSellOrder();
        break;

      default:
        throw new Error('Unknown order type');
    }

    res.status(201).json({
      orderId,
    });
  } catch (e) {
    if (e instanceof Error) {
      next(e);
    }
  }
};
