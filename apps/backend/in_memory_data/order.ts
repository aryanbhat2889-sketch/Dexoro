import type { OrderSchemaType } from '@repo/zod/schemas';
import type { dataOrder, Order } from '../types/order';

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

  public placeOrder(data: dataOrder): string {
    const order = {
      orderId: data.orderId,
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
