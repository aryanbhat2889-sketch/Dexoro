import z from 'zod';
import { AssetSchema } from './order';

const unixTimeSchema = z.number().int().positive().min(0);

export const timeIntervalSchema = z.enum([
  '1m',
  '5m',
  '15m',
  '30m',
  '1h',
  '1d',
]);
export type TimeIntervalType = z.infer<typeof timeIntervalSchema>;

export const CandleSchema = z.object({
  asset: AssetSchema,
  startTime: unixTimeSchema,
  endTime: unixTimeSchema,
  ts: timeIntervalSchema,
});

export type CandleSchemaType = z.infer<typeof CandleSchema>;
