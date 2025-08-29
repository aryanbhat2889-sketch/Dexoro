import { useMemo } from 'react';

type TradingViewProps = {
  height?: number;
};

type Candle = { open: number; high: number; low: number; close: number };

export const TradingView = ({ height = 420 }: TradingViewProps) => {
  const numBars = 60;

  const data = useMemo<Candle[]>(() => {
    return Array.from({ length: numBars }).map((_, i) => {
      const base = 100 + i * 0.3 + Math.sin(i / 5) * 3;
      const open = base + (Math.random() - 0.5) * 2;
      const close = base + (Math.random() - 0.5) * 2;
      const high = Math.max(open, close) + Math.random() * 2.5;
      const low = Math.min(open, close) - Math.random() * 2.5;
      return { open, high, low, close };
    });
  }, []);

  const prices = data.flatMap(d => [d.open, d.high, d.low, d.close]);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return (
    <div className='w-full'>
      <svg viewBox={`0 0 800 ${height}`} width='100%' height={height}>
        <defs>
          <linearGradient id='gridGrad' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='rgba(148,163,184,0.25)' />
            <stop offset='100%' stopColor='rgba(148,163,184,0.1)' />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x='0' y='0' width='800' height={height} fill='transparent' />

        {/* Grid */}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`grid-${i}`}
            x1={40}
            x2={788}
            y1={16 + (i * (height - 36)) / 4}
            y2={16 + (i * (height - 36)) / 4}
            stroke='rgba(148,163,184,0.2)'
            strokeWidth={1}
          />
        ))}

        {/* Y scale labels */}
        {Array.from({ length: 5 }).map((_, i) => {
          const p = maxPrice - (i * (maxPrice - minPrice)) / 4;
          const y = 16 + (i * (height - 36)) / 4;
          return (
            <text
              key={`label-${i}`}
              x={36}
              y={y}
              textAnchor='end'
              dominantBaseline='middle'
              fill='#94a3b8'
              fontSize='12'
            >
              {p.toFixed(2)}
            </text>
          );
        })}

        {/* Candles */}
        {data.map((d, i) => {
          const plotW = 748;
          const plotH = height - 36;
          const x = 40 + (i + 0.5) * (plotW / numBars);
          const yFor = (p: number) => 16 + (maxPrice - p) * (plotH / (maxPrice - minPrice || 1));
          const isUp = d.close >= d.open;
          const color = isUp ? '#22c55e' : '#ef4444';

          const yOpen = yFor(d.open);
          const yClose = yFor(d.close);
          const yHigh = yFor(d.high);
          const yLow = yFor(d.low);
          const barW = Math.max(2, (plotW / numBars) * 0.6);

          return (
            <g key={`c-${i}`}> 
              {/* Wick */}
              <line x1={x} x2={x} y1={yHigh} y2={yLow} stroke={color} strokeWidth={1} />
              {/* Body */}
              <rect
                x={x - barW / 2}
                y={Math.min(yOpen, yClose)}
                width={barW}
                height={Math.max(1, Math.abs(yClose - yOpen))}
                fill={color}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};


