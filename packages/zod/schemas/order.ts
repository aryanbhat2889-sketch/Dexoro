import { z } from 'zod';

const TradeSchema = z.enum(['buy', 'sell']);
const AssetSchema = z.enum(['BTCUSDT', 'ETHUSDT', 'BNBUSDT']);
const LeverageSchema = z.enum(['5', '10', '20', '100']).optional();

export const OrderSchema = z.object({
  type: TradeSchema,
  asset: AssetSchema,
  margin: z.number(),
  leverage: LeverageSchema,
  stopLoss: z.number().optional(),
  takeProfit: z.number().optional(),
});

export type OrderSchemaType = z.infer<typeof OrderSchema>;
