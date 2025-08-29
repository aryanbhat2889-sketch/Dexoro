export type SymbolTypes = 'BTCUSDT' | 'ETHUSDT' | 'BNBUSDT';
export type MappedBinanceCoinsDataType = {
  data: {
    symbol: SymbolTypes;
    ask: number;
    bid: number;
    trade_time: number;
  };
};

export type DataArrayBinanceCoinsData = {
  symbol: SymbolTypes;
  ask: number;
  bid: number;
  trade_time: number;
};

type EventType = 'trade';

export type IncomingBinanceCoinsType = {
  stream: string;
  data: {
    e: EventType;
    E: number;
    s: SymbolTypes;
    t: number;
    p: string;
    q: string;
    T: number;
    m: boolean;
    M: boolean;
  };
};
