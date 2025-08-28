import { z } from 'zod';

const TradeSchema = z.enum(['long', 'short']);
const AssetSchema = z.enum(['BTCUSDT', 'ETHUSDT']);

export const OrderSchema = z.object({
  type: TradeSchema,
  qty: z.number().nonnegative(),
  asset: AssetSchema,
  stopLoss: z.number().optional(),
  takeProfit: z.number().optional(),
});

export type OrderSchemaType = z.infer<typeof OrderSchema>;
