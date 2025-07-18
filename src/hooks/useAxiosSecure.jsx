import { use, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';

const axiosSecure = axios.create({
  baseURL: 'http://localhost:3000',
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
