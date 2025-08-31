import type { MappedBinanceCoinsDataType } from '@repo/types';
import { pool } from './index';
import { dbConnect } from './index';
import type { TimeIntervalType } from '../zod/schemas';

await dbConnect();

export async function insertTradesBulk(
  data: MappedBinanceCoinsDataType[]
): Promise<void> {
  const promiseArray = data.map((trade) => {
    return insertTrade(trade);
  });

  Promise.all(promiseArray)
    .then(() => {
      console.log('Promises executed');
    })
    .catch((e) => {
      console.error(e);
    });
}

async function insertTrade(
  incomingData: MappedBinanceCoinsDataType
): Promise<MappedBinanceCoinsDataType> {
  const query = `
    INSERT INTO trade_price (symbol, ask_price, bid_price, time)
    VALUES ($1, $2, $3, to_timestamp($4))
    RETURNING *;
  `;
  const { data } = incomingData;
  const values = [data.symbol, data.ask, data.bid, data.trade_time];

  const res = await pool.query(query, values);

  return res.rows[0];
}

export async function getRecentTrades(
  symbol: string,
  limit = 100
): Promise<MappedBinanceCoinsDataType[]> {
  const query = `
    SELECT * FROM trade_price
    WHERE symbol = $1
    ORDER BY trade_time DESC
    LIMIT $2;
  `;
  const res = await pool.query(query, [symbol, limit]);
  return res.rows;
}

export async function getCandles(
  symbol: string,
  interval: TimeIntervalType,
  limit = 100
) {
  const viewName = {
    '1m': 'trade_price_1m',
    '5m': 'trade_price_5m',
    '15m': 'trade_price_15m',
    '30m': 'trade_price_30m',
    '1h': 'trade_price_1h',
    '1d': 'trade_price_1d',
  }[interval];

  const query = `
    SELECT *
    FROM ${viewName}
    WHERE symbol = $1
    ORDER BY bucket DESC
    LIMIT $2;
  `;

  const res = await pool.query(query, [symbol, limit]);
  return res.rows;
}
