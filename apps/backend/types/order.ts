import type { SymbolTypes } from '@repo/types';
import type { TradeType } from './trade';

export type Order = {
  id: string;
  type: TradeType;
  qty: number;
  asset: SymbolTypes;
  stopLoss?: number;
  takeProfit?: number;
  userId: string;
  assetPrice: number;
};
