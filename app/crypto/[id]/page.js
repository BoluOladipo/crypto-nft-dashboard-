'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function CoinDetail() {
  const params = useParams();
  const { id } = params;
  const [coinData, setCoinData] = useState(null);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Fetch coin details
    fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then(res => res.json())
      .then(data => setCoinData(data));

    // Fetch chart data (7 days)
    fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`)
      .then(res => res.json())
      .then(data => setChartData(data.prices));
  }, [id]);

  if (!coinData) return <p style={{ textAlign: 'center' }}>Loading...</p>;

  const chart = {
    labels: chartData.map(item => new Date(item[0]).toLocaleDateString()),
    datasets: [
      {
        label: 'Price (USD)',
        data: chartData.map(item => item[1]),
        borderColor: 'blue',
        backgroundColor: 'lightblue',
      }
    ]
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{coinData.name} ({coinData.symbol.toUpperCase()})</h1>
      <p>Current Price: ${coinData.market_data.current_price.usd}</p>
      <p>Market Cap: ${coinData.market_data.market_cap.usd.toLocaleString()}</p>
      <div style={{ maxWidth: '800px', marginTop: '2rem' }}>
        <Line data={chart} />
      </div>
    </div>
  );
}
