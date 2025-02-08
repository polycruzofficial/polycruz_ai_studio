import axios from 'axios';

const fetchUserActivity = async (userAddress: string) => {
  try {
    const response = await axios.get('https://api-sepolia.reservoir.tools/users/activity/v6', {
      params: {
        users: [userAddress],
        limit: 20,
        excludeSpam: true,
        excludeNsfw: true,
      },
      headers: {
        'x-api-key': '2fb57ee0-63ec-53bb-9311-5a0cc6b8bc49'
      }
    });

    return response.data.activities;
  } catch (error) {
    console.error('Error fetching user activity:', error);
    return [];
  }
};

export default fetchUserActivity;
