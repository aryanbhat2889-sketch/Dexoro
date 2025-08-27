import WebSocket from 'ws';

import type {
  IncomingBinanceCoinsType,
  MappedBinanceCoinsDataType,
} from '@repo/types';
import { enqueue, redisClient } from '@repo/redis';

const ASK_MARKUP = 0.013;
const BID_MARKDOWN = 0.012;
const QUEUE_NAME = 'prices';

const ws = new WebSocket(
  'wss://stream.binance.com:9443/stream?streams=btcusdt@trade/ethusdt@trade'
);

ws.onopen = () => {
  console.log('Connected to WebSocket server');
};
ws.onmessage = async (message) => {
  const parsedData: IncomingBinanceCoinsType = JSON.parse(
    message.data.toString()
  );
  const { data } = parsedData;
  if (data) {
    const ask_price = Number(data.p) + Number(data.p) * ASK_MARKUP;
    const bid_price = Number(data.p) - Number(data.p) * BID_MARKDOWN;

    const mapped: MappedBinanceCoinsDataType = {
      data: {
        symbol: data.s,
        ask: ask_price,
        bid: bid_price,
        T: data.T,
      },
    };
    const redis = await redisClient();
    await redis.publish('prices', JSON.stringify(mapped));
    const payloadStringified = JSON.stringify(mapped);
    await redis.lPush(QUEUE_NAME, payloadStringified);
  }
};

ws.onclose = () => {
  console.log('Disconnected from WebSocket server');
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};
