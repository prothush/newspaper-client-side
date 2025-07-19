import { use, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';

const axiosSecure = axios.create({
  baseURL: 'https://newspaper-server-side-neon.vercel.app',
});

const useAxiosSecure = () => {
  const { user, loading } = use(AuthContext);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!loading && token) {
      axiosSecure.defaults.headers.common['Authorization'] = token;
    }
  }, [loading]);

  return { axiosSecure };
};

export default useAxiosSecure;
