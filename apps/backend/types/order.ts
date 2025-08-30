import type { SymbolTypes } from '@repo/types';
import type { LeverageOptions, TradeType } from './trade';

export type Order = {
  orderId: string;
  userId: string;
  type: TradeType;
  margin: number;
  leverage: LeverageOptions;
  openPrice: number;
  closePrice?: number;
  asset: SymbolTypes;
  stopLoss?: number;
  takeProfit?: number;
  pnl?: number;
  status: OrderStatus;
};

export type dataOrder = {
  userId: string;
  type: TradeType;
  margin: number;
  leverage: LeverageOptions;
  openPrice: number;
  asset: SymbolTypes;
  status: OrderStatus;
};

export type dataOrderEntry = Omit<dataOrder, 'orderId'>;
const orderStatus = ['open', 'close'];
type OrderStatus = (typeof orderStatus)[number];
