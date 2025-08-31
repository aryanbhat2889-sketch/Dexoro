import type { CandlestickData } from 'lightweight-charts';
import { CandleChart } from '../components/TradingView';

export const Dashboard = () => {
  const generateCandlestickData = (): CandlestickData[] => [
    {
      time: '2019-05-17',
      open: 190.86,
      high: 194.5,
      low: 190.75,
      close: 192.58,
    },
    {
      time: '2019-05-20',
      open: 191.13,
      high: 192.86,
      low: 190.61,
      close: 190.95,
    },
    {
      time: '2019-05-21',
      open: 187.13,
      high: 192.52,
      low: 186.34,
      close: 191.45,
    },
    {
      time: '2019-05-22',
      open: 190.49,
      high: 192.22,
      low: 188.05,
      close: 188.91,
    },
    {
      time: '2019-05-23',
      open: 188.45,
      high: 192.54,
      low: 186.27,
      close: 192.0,
    },
    {
      time: '2019-05-24',
      open: 192.54,
      high: 193.86,
      low: 190.41,
      close: 193.59,
    },
  ];
  return (
    <div className='w-full max-w-6xl mx-auto p-4'>
      <div className='mb-4 text-xl font-semibold text-slate-600'>
        Dummy Trading View
      </div>
      <div className='rounded-lg border border-slate-200/60 p-2'>
        <CandleChart data={generateCandlestickData()} />
      </div>
    </div>
  );
};
