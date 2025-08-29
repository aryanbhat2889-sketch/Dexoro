import { TradingView } from '../components/TradingView';

export const Dashboard = () => {
  return (
    <div className='w-full max-w-6xl mx-auto p-4'>
      <div className='mb-4 text-xl font-semibold text-slate-600'>Dummy Trading View</div>
      <div className='rounded-lg border border-slate-200/60 p-2'>
        <TradingView height={420} />
      </div>
    </div>
  );
};
