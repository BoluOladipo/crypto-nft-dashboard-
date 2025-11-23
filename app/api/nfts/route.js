export async function GET() {
  try {
    // Use a public NFT API with no authentication
    const res = await fetch('https://testnets-api.opensea.io/api/v1/assets?order_direction=desc&limit=10', {
      headers: {
        Accept: 'application/json',
      },
      next: { revalidate: 60 } // Optional: cache for 60 seconds
    });

    if (!res.ok) {
      return Response.json({ error: 'Failed to fetch NFTs' }, { status: res.status });
    }

    const data = await res.json();
    return Response.json({ nfts: data.assets });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
