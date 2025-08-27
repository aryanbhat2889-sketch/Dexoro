export const initSql = `-- 1. Enable the extension
CREATE EXTENSION IF NOT EXISTS timescaledb CASCADE;

-- 2. Create the raw data table
CREATE TABLE IF NOT EXISTS trade_price (
  time        TIMESTAMPTZ       NOT NULL,
  symbol      TEXT              NOT NULL,
  bid_price   DOUBLE PRECISION  NOT NULL,
  ask_price   DOUBLE PRECISION  NOT NULL,
  created_at  TIMESTAMPTZ       NOT NULL DEFAULT NOW()
);

-- 3. Convert to hypertable
SELECT create_hypertable(
  'trade_price',
  'time',
  if_not_exists => TRUE,
  chunk_time_interval => INTERVAL '1 hour'
);

-- 4. Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_trade_price_symbol_time ON trade_price (symbol, time DESC);
CREATE INDEX IF NOT EXISTS idx_trade_price_created_at ON trade_price (created_at);

-- 5. Continuous aggregates: define OHLC for each timeframe

-- 1-minute chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_1m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('1 minute', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_1m',
  start_offset => INTERVAL '1 hour',
  end_offset => INTERVAL '1 minute',
  schedule_interval => INTERVAL '1 minute'
);

-- 5-minute chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_5m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('5 minutes', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_5m',
  start_offset => INTERVAL '2 hours',
  end_offset => INTERVAL '5 minutes',
  schedule_interval => INTERVAL '5 minutes'
);

-- 15-minute chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_15m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('15 minutes', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_15m',
  start_offset => INTERVAL '4 hours',
  end_offset => INTERVAL '15 minutes',
  schedule_interval => INTERVAL '15 minutes'
);

-- 30-minute chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_30m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('30 minutes', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_30m',
  start_offset => INTERVAL '6 hours',
  end_offset => INTERVAL '30 minutes',
  schedule_interval => INTERVAL '30 minutes'
);

-- 1-hour chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_1h
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('1 hour', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_1h',
  start_offset => INTERVAL '12 hours',
  end_offset => INTERVAL '1 hour',
  schedule_interval => INTERVAL '1 hour'
);

-- Daily chart
CREATE MATERIALIZED VIEW IF NOT EXISTS candlestick_1d
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('1 day', time) AS bucket,
  symbol,
  FIRST(ask_price, time) AS open,
  MAX(ask_price) AS high,
  MIN(bid_price) AS low,
  LAST(bid_price, time) AS close,
  COUNT(*) AS volume
FROM trade_price
GROUP BY bucket, symbol
WITH NO DATA;


SELECT add_continuous_aggregate_policy(
  'candlestick_1d',
  start_offset => INTERVAL '2 days',
  end_offset => INTERVAL '1 hour',
  schedule_interval => INTERVAL '1 hour'
);

-- Compression policy for older data (compress data older than 7 days)
SELECT add_compression_policy('trade_price', INTERVAL '7 days');

-- Retention policy (optional - remove data older than 1 year)
-- SELECT add_retention_policy('trade_price', INTERVAL '1 year');`;
