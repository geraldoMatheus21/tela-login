import axios from 'axios';

const api = axios.create({
  baseURL: 'https://sua-api-real.com.br', // Substitua pela URL do bootcamp
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;