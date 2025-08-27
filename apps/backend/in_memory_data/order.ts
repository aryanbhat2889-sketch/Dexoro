import type { OrderSchemaType } from '@repo/zod/schemas';
import type { Order } from '../types/order';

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
      id: String(Math.ceil(Math.random() * 10000000)),
      type: data.type,
      qty: data.qty,
      asset: data.asset,
      userId,
      assetPrice: 1,
    };
    this.orders.push(order);
  }
}
