export type BinanceDataType = {
  data: {
    symbol: SymbolTypes;
    ask: number;
    bid: number;
    T: number;
  };
};

type SymbolTypes = 'BTCUSDT' | 'ETHUSDT';
