import axios from 'axios';
import { BACKEND_BASE_URL } from './config';

const axiosClient = axios.create({
  baseURL: BACKEND_BASE_URL,
  // withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for handling API errors
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage =
      error.response?.data?.message || 'Something went wrong!';
    console.error(errorMessage);
    return Promise.reject(error);
  },
);

export default axiosClient;
