




import axios from 'axios';
import { useEffect } from 'react';
import useAuth from './useAuth';

const axiosSecure = axios.create({
  baseURL: 'http://localhost:3000', 
});

const useAxiosSecure = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return; 

    const interceptor = axiosSecure.interceptors.request.use(
      async (config) => {
     
        const token = await user.getIdToken(true);
        config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => Promise.reject(error)
    );


    
    const responseInterceptor = axiosSecure.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403) {
      alert("Your account is blocked. Contact admin.");

      
    }
    return Promise.reject(error);
  }
);

    
    return () => {
      axiosSecure.interceptors.request.eject(interceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user]);

  return axiosSecure;
};

export default useAxiosSecure;
