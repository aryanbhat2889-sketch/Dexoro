export type BinanceDataType = {
  data: {
    symbol: SymbolTypes;
    price: string;
    T: number;
  };
};

type SymbolTypes = 'BTCUSDT' | 'ETHUSDT';
