const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  getUser: async (userId: number) => {
    const response = await fetch(`${API_BASE_URL}/user/${userId}`);
    return response.json();
  },

  getLeaderboard: async () => {
    const response = await fetch(`${API_BASE_URL}/leaderboard`);
    return response.json();
  },

  getRewards: async (userId: number) => {
    const response = await fetch(`${API_BASE_URL}/rewards/${userId}`);
    return response.json();
  },

  getStats: async (userId: number) => {
    const response = await fetch(`${API_BASE_URL}/stats/${userId}`);
    return response.json();
  },
};