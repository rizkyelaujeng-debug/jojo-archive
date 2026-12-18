import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://api.jikan.moe/v4',
  timeout: 5500,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      return Promise.reject(
        new Error('Terlalu banyak permintaan ke Jikan API. Tunggu sebentar lalu coba lagi.')
      );
    }
    const message =
      error.response?.data?.message ||
      error.message ||
      'Gagal memuat data dari server.';
    return Promise.reject(new Error(message));
  }
);
