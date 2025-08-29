import type { OrderSchemaType } from '@repo/zod/schemas';
import type { Order } from '../types/order';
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

  public async placeOrder(data: OrderSchemaType, userId: string) {
    const order = {
      id: uuidv4(),
      type: data.type,
      qty: data.qty,
      asset: data.asset,
      userId,
      assetPrice: 1,
    };
    this.orders.push(order);
  }
}
