import axios from 'axios';
import type { Time } from 'lightweight-charts';
import { useEffect, useState } from 'react';

type CandleData = {
  time: Time;
  open: number;
  close: number;
  high: number;
  low: number;
  decimal: number;
};

export const useFetchData = (url: string) => {
  const [data, setData] = useState<CandleData[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await axios.get<CandleData[]>(url);
        const data: CandleData[] = response.data;
        setData(data);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return { data, loading };
};
