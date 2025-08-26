import WebSocket from 'ws';

import { getPublisher } from '@repo/redis';
import type { BinanceDataType } from '@repo/types';

const ASK_MARKUP = 0.013;
const BID_MARKDOWN = 0.012;

const ws = new WebSocket(
  'wss://stream.binance.com:9443/stream?streams=btcusdt@trade/ethusdt@trade'
);

ws.onopen = () => {
  console.log('Connected to WebSocket server');
};
ws.onmessage = async (message) => {
  const parsedData = JSON.parse(message.data.toString());

  if (parsedData.data) {
    const ask_price =
      Number(parsedData.data.p) +
      Number(parsedData.data.p) * ASK_MARKUP;
    const bid_price =
      Number(parsedData.data.p) -
      Number(parsedData.data.p) * BID_MARKDOWN;
    const mapped: BinanceDataType = {
      data: {
        symbol: parsedData.data.s,
        ask: ask_price,
        bid: bid_price,
        T: parsedData.data.T,
      },
    };
    const redis = await getPublisher();
    await redis.publish('prices', JSON.stringify(mapped));
  }
};

ws.onclose = () => {
  console.log('Disconnected from WebSocket server');
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};
