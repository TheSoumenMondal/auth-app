const API_BASE_URL = 'https://api.freeapi.app/api/v1';

const api = {
  async registerUser(userData) {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  async loginUser(credentials) {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  async logoutUser() {
    const response = await fetch(`${API_BASE_URL}/users/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    return response.json();
  },

  async getCurrentUser() {
    const response = await fetch(`${API_BASE_URL}/users/current-user`, {
      credentials: 'include',
    });
    return response.json();
  },
};

export default api;
