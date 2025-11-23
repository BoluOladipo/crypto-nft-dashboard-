'use client';
import styled from 'styled-components';
import Link from 'next/link';


const Card = styled.div`
  background-color: white;
  padding: 1rem;
  margin: 1rem;
  border-radius: 8px;
  width: 200px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  cursor: pointer;
`;

export default function CryptoCard({ coin }) {
  return (
    <Link href={`/crypto/${coin.id}`}>
      <Card>
        <h3>{coin.name} ({coin.symbol.toUpperCase()})</h3>
        <p>Price: ${coin.current_price}</p>
        <p>Market Cap: ${coin.market_cap.toLocaleString()}</p>
        <p style={{ color: coin.price_change_percentage_24h >= 0 ? 'green' : 'red' }}>
          24h Change: {coin.price_change_percentage_24h.toFixed(2)}%
        </p>
      </Card>
    </Link>
  );
}
