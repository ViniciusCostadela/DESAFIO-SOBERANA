import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // URL da API que o professor mandou
});

export default api;