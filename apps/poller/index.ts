import WebSocket from 'ws';
import type { BinanceDataType } from './types';

const ws = new WebSocket(
  'wss://stream.binance.com:9443/stream?streams=btcusdt@trade/ethusdt@trade'
);

ws.onopen = () => {
  console.log('Connected to WebSocket server');
};
ws.onmessage = (message) => {
  const parsedData = JSON.parse(message.data.toString());

  if (parsedData.data) {
    const mapped: BinanceDataType = {
      data: {
        symbol: parsedData.data.s,
        price: parsedData.data.p,
        T: parsedData.data.T,
      },
    };
  }
};

ws.onclose = () => {
  console.log('Disconnected from WebSocket server');
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};
