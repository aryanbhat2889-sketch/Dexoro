import { insertTradesBulk } from '@repo/db/functions';
import { dequeueTillLimit } from '@repo/redis';
import type { MappedBinanceCoinsDataType } from '@repo/types';

const QUEUE_NAME = 'prices';
const timeInterval = 10 * 1000;

async function BatchToDB() {
  try {
    const items = await dequeueTillLimit(QUEUE_NAME, 100);
    if (!items) return;

    const parsedItems: MappedBinanceCoinsDataType[] = items?.map(
      (item) => {
        return JSON.parse(item);
      }
    );

    if (!parsedItems) {
      return;
    }
    parsedItems;
    await insertTradesBulk(parsedItems);
    console.log('after insert');
  } catch (e) {
    console.error('error', e);
  }
}
setInterval(() => {
  BatchToDB();
}, timeInterval);

BatchToDB();
