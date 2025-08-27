type SymbolTypes = 'BTCUSDT' | 'ETHUSDT';
export type MappedBinanceCoinsDataType = {
  data: {
    symbol: SymbolTypes;
    ask: number;
    bid: number;
    T: number;
  };
};

type EventType = 'trade';
export type BinanceCoins = 'ETHUSDT' | 'BTCUSDT';

export type IncomingBinanceCoinsType = {
  stream: string;
  data: {
    e: EventType;
    E: number;
    s: BinanceCoins;
    t: number;
    p: string;
    q: string;
    T: number;
    m: boolean;
    M: boolean;
  };
};
