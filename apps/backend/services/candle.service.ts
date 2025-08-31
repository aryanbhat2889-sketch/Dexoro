import { getCandles } from '@repo/db/functions';
import type { CandleSchemaType } from '@repo/zod/schemas';

class CandleService {
  async getCandleData(data: CandleSchemaType) {
    const { asset, startTime, endTime, ts } = data;

    const getCandleData = await getCandles(asset, ts);

    const filteredData = getCandleData.filter((candle) => {
      const bucketTime = new Date(candle.bucket).getTime();
      return bucketTime >= startTime && bucketTime <= endTime;
    });

    if (!filteredData) {
      throw new Error('Error while getting data');
    }

    return filteredData;
  }
}

export const candleService = new CandleService();
