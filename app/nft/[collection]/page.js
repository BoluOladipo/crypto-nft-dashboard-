'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function NFTDetail() {
  const params = useParams();
  const { collection } = params;
  const [nfts, setNFTs] = useState([]);

  useEffect(() => {
    fetch(`https://api.opensea.io/api/v1/assets?collection=${collection}&order_direction=desc&limit=10`)
      .then(res => res.json())
      .then(data => setNFTs(data.assets));
  }, [collection]);

  if (!nfts.length) return <p style={{ textAlign: 'center' }}>Loading...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>NFT Collection: {collection}</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {nfts.map(nft => (
          <div key={nft.id} style={{ width: '200px', margin: '1rem', padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <img src={nft.image_url} alt={nft.name} style={{ width: '100%', borderRadius: '4px' }} />
            <h3>{nft.name}</h3>
            <p>Price: {nft.last_sale?.total_price || 'N/A'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
