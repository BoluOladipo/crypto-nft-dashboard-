'use client';
import { useEffect, useState } from 'react';
import CryptoCard from '../components/CryptoCard';
import NFTCard from '../components/NFTCard';
import styled from 'styled-components';

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

export default function Home() {
  const [cryptos, setCryptos] = useState([]);
  const [nfts, setNFTs] = useState([]);

  useEffect(() => {
    fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false')
      .then(res => res.json())
      .then(data => setCryptos(data));

   fetch('/api/nfts')
  .then(res => res.json())
  .then(data => setNFTs(data.nfts || []));

  }, []);

  // Price alerts
  useEffect(() => {
    if (Notification.permission !== 'granted') Notification.requestPermission();
    const interval = setInterval(() => {
      cryptos.forEach(coin => {
        if (coin.current_price > 50000) {
          new Notification(`${coin.name} price alert!`, { body: `Price: $${coin.current_price}` });
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [cryptos]);

  return (
    <main>
      <h2 style={{ textAlign: 'center', marginTop: '1rem' }}>Top Cryptos</h2>
      <Grid>{cryptos.map(coin => <CryptoCard key={coin.id} coin={coin} />)}</Grid>
      <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Trending NFTs</h2>
      <Grid>{nfts.map(nft => <NFTCard key={nft.id} nft={nft} />)}</Grid>
    </main>
  );
}
