import { z } from 'zod';

const TradeSchema = z.enum(['buy', 'sell']);
const AssetSchema = z.enum(['BTCUSDT', 'ETHUSDT', 'BNBUSDT']);
const LeverageSchema = z.enum(['5', '10', '20', '100']);

const LeverageDefault = 1 as const;
const Leverage5Percent = 5 as const;
const Leverage10Percent = 10 as const;
const Leverage20Percent = 20 as const;
const Leverage100Percent = 100 as const;

const NumericStatusSchema = z.union([
  z.literal(LeverageDefault),
  z.literal(Leverage5Percent),
  z.literal(Leverage10Percent),
  z.literal(Leverage20Percent),
  z.literal(Leverage100Percent),
]);

export const OrderSchema = z.object({
  type: TradeSchema,
  asset: AssetSchema,
  margin: z.number(),
  leverage: NumericStatusSchema,
  stopLoss: z.number().optional(),
  takeProfit: z.number().optional(),
});

export type OrderSchemaType = z.infer<typeof OrderSchema>;
