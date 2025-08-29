import type { SymbolTypes } from '@repo/types';
import type { LeverageOptions, TradeType } from './trade';

export type Order = {
  orderId: string;
  userId: string;
  type: TradeType;
  margin: number;
  leverage?: LeverageOptions;
  openPrice: number;
  closePrice?: number;
  asset: SymbolTypes;
  stopLoss?: number;
  takeProfit?: number;
  pnl?: number;
  status: OrderStatus;
};

type OrderStatus = 'open' | 'close';
