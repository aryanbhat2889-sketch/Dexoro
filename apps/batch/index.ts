import { insertTradesBulk } from '@repo/db/functions';
import { dequeueTillLimit } from '@repo/redis';

const QUEUE_NAME = 'prices';
const timeInterval = 10 * 1000;

async function BatchToDB() {
  try {
    const items = await dequeueTillLimit(QUEUE_NAME, 100);
    const parsedItems = items?.map((item) => {
      return JSON.parse(item);
    });

    if (!parsedItems) {
      return;
    }
    await insertTradesBulk(parsedItems);
  } catch (e) {
    console.error('error', e);
  }
}
setInterval(() => {
  BatchToDB();
}, timeInterval);
