import WebSocket from 'ws';

import {
  PRICE_MULTIPLIER_FOR_DECIMAL,
  PUB_SUB_NAME,
  QUEUE_NAME,
  type IncomingBinanceCoinsType,
  type MappedBinanceCoinsDataType,
} from '@repo/types';
import { redisClient } from '@repo/redis';

const ASK_MARKUP = 0.0065;
const BID_MARKDOWN = 0.0035;

const ws = new WebSocket(
  'wss://stream.binance.com:443/stream?streams=btcusdt@trade/ethusdt@trade/bnbusdt@trade'
);

ws.onopen = () => {
  console.log('Connected to WebSocket server');
};
ws.onmessage = async (message) => {
  const parsedData: IncomingBinanceCoinsType = JSON.parse(
    message.data.toString()
  );
  const { data } = parsedData;
  const price = Number(data.p) * PRICE_MULTIPLIER_FOR_DECIMAL;
  if (data) {
    const ask_price = Math.trunc(price + price * ASK_MARKUP);
    const bid_price = Math.trunc(price - price * BID_MARKDOWN);

    const mapped: MappedBinanceCoinsDataType = {
      data: {
        symbol: data.s,
        ask: ask_price,
        bid: bid_price,
        trade_time: data.T,
      },
    };

    const redis = await redisClient();
    const payloadStringified = JSON.stringify(mapped);
    await redis.publish(PUB_SUB_NAME, payloadStringified);
    await redis.lPush(QUEUE_NAME, payloadStringified);
  }
};

ws.onclose = () => {
  console.log('Disconnected from WebSocket server');
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};
