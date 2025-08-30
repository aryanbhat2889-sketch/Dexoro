import type { OrderSchemaType } from '@repo/zod/schemas';
import type { dataOrderEntry, Order } from '../types/order';
import { v4 as uuidv4 } from 'uuid';

export class OrderData {
  private static instance: OrderData;
  private orders: Order[] = [];
  private constructor() {}

  public static getInstance(): OrderData {
    if (!OrderData.instance) {
      OrderData.instance = new OrderData();
    }
    return OrderData.instance;
  }

  public async placeOrder(data: dataOrderEntry): Promise<string> {
    const order = {
      orderId: uuidv4(),
      userId: data.userId,
      type: data.type,
      margin: data.margin,
      openPrice: data.openPrice,
      leverage: data.leverage,
      asset: data.asset,
      status: 'open',
    };
    this.orders.push(order);
    return order.orderId;
  }
}
