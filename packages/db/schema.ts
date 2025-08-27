export const schema = `
CREATE TABLE IF NOT EXISTS trade_price (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(50) NOT NULL,
    ask_price NUMERIC(18, 8) NOT NULL,
    bid_price NUMERIC(18, 8) NOT NULL,
    trade_time TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    inserted_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW() NOT NULL
);

SELECT create_hypertable('trade_price', 'trade_time', if_not_exists => TRUE);

-- Continuous aggregates
CREATE MATERIALIZED VIEW IF NOT EXISTS trade_price_1m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('1 minute', trade_time) AS bucket,
  symbol,
  AVG(ask_price) AS avg_ask,
  AVG(bid_price) AS avg_bid,
  MIN(ask_price) AS min_ask,
  MAX(ask_price) AS max_ask,
  MIN(bid_price) AS min_bid,
  MAX(bid_price) AS max_bid
FROM trade_price
GROUP BY bucket, symbol;

CREATE MATERIALIZED VIEW IF NOT EXISTS trade_price_5m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('5 minutes', trade_time) AS bucket,
  symbol,
  AVG(ask_price) AS avg_ask,
  AVG(bid_price) AS avg_bid,
  MIN(ask_price) AS min_ask,
  MAX(ask_price) AS max_ask,
  MIN(bid_price) AS min_bid,
  MAX(bid_price) AS max_bid
FROM trade_price
GROUP BY bucket, symbol;

CREATE MATERIALIZED VIEW IF NOT EXISTS trade_price_15m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('15 minutes', trade_time) AS bucket,
  symbol,
  AVG(ask_price) AS avg_ask,
  AVG(bid_price) AS avg_bid,
  MIN(ask_price) AS min_ask,
  MAX(ask_price) AS max_ask,
  MIN(bid_price) AS min_bid,
  MAX(bid_price) AS max_bid
FROM trade_price
GROUP BY bucket, symbol;

CREATE MATERIALIZED VIEW IF NOT EXISTS trade_price_30m
WITH (timescaledb.continuous) AS
SELECT
  time_bucket('30 minutes', trade_time) AS bucket,
  symbol,
  AVG(ask_price) AS avg_ask,
  AVG(bid_price) AS avg_bid,
  MIN(ask_price) AS min_ask,
  MAX(ask_price) AS max_ask,
  MIN(bid_price) AS min_bid,
  MAX(bid_price) AS max_bid
FROM trade_price
GROUP BY bucket, symbol;
`;
