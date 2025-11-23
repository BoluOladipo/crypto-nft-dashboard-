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

const Img = styled.img`
  width: 100%;
  border-radius: 4px;
`;

export default function NFTCard({ nft }) {
  return (
    <Link href={`/nft/${nft.collection.slug}`}>
      <Card>
        <Img src={nft.image_url} alt={nft.name} />
        <h3>{nft.name}</h3>
        <p>Collection: {nft.collection.name}</p>
        <p>Price: {nft.last_sale?.total_price || 'N/A'}</p>
      </Card>
    </Link>
  );
}
