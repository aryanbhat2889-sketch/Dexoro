import { Navbar } from '../components/Navbar';
import { TradingView } from '../components/TradingView';
import { useFetchData } from '../hooks/TradingData';

export const Dashboard = () => {
  const { data, loading } = useFetchData('https://google.com');

  if (loading) return <p>Loading...</p>;
  if (!data) return null;
  return (
    <div>
      <Navbar />
      <TradingView data={data} />
    </div>
  );
};
