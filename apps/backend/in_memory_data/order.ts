import type { dataOrder, Order } from '../types/order';
import { marginMultiplierForDecimal } from '../types/decimal';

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
    const margin = data.margin * marginMultiplierForDecimal;
    const order = {
      orderId: data.orderId,
      userId: data.userId,
      type: data.type,
      margin,
      openPrice: data.openPrice,
      closePrice: data.closePrice,
      leverage: data.leverage,
      asset: data.asset,
      status: 'open',
    };
    this.orders.push(order);
    return order.orderId;
  }

  public getOpenOrders(): Order[] {
    return this.orders.filter((order) => order.status === 'open');
  }
  public getClosedOrders(): Order[] {
    return this.orders.filter((order) => order.status === 'closed');
  }
}
