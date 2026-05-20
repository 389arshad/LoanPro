import axios from 'axios';
import { toast } from 'react-toastify';

const instance = axios.create({
  // baseURL: 'https://helpful-gentleness-production-ebe8.up.railway.app',
  baseURL: 'http://localhost:8082',
});

instance.interceptors.request.use(
  async (config) => {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (!error.response) {
      toast.info(
        'There is a problem at server side please try after sometime',
        {
          position: 'top-center',
          autoClose: 3000,
        }
      );
    }
    if (
      error.response.data.message == 'Token expired' &&
      error.response.status === 401
    ) {
      toast.error('Your Session is Expired login again', {
        position: 'top-center',
        autoClose: 4000,
      });

      setTimeout(() => {
        // clear auth data
        document.cookie = 'auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
        localStorage.clear();
        window.location.href = '/';
      }, 3000);
    }

    return Promise.reject(error);
  }
);

export default instance;
