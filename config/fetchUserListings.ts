import axios from 'axios';

const fetchUserListings = async (userAddress: string) => {
  try {
    const response = await axios.get(`https://api-sepolia.reservoir.tools/users/${userAddress}/asks/v1`, {
      params: {
        limit: 20,
      },
      headers: {
        'x-api-key': '2fb57ee0-63ec-53bb-9311-5a0cc6b8bc49'
      }
    });

    return response.data.orders.map((order: any) => ({
      listingId: order.id,
      assetContract: order.contract,
      tokenId: order.tokenSetId.split(':')[2],
      quantity: order.quantityRemaining,
      currency: order.price.currency.symbol,
      pricePerToken: order.price.amount.raw,
      startTimestamp: order.validFrom,
      endTimestamp: order.validUntil,
      listingCreator: order.maker,
    }));
  } catch (error) {
    console.error('Error fetching user listings:', error);
    return [];
  }
};

export default fetchUserListings;
