
import useAxiosSecure from '../hooks/useAxiosSecure';
import { useEffect, useState } from 'react';
import UserHome from './UserHome';
import ProviderHome from './ProviderHome';
import AdminHome from './AdminHome';
import Loader from '../Shared/Loader';

const Dashboard = () => {
  const axiosSecure = useAxiosSecure();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    axiosSecure.get('/user/profile')
      .then(res => setUserData(res.data))
      .catch(() => setUserData(null));
  }, []);

  if (!userData) return <Loader/>;

  if (userData.role === 'admin') return <AdminHome />;
  if (userData.role === 'provider') return <ProviderHome />;
  return <UserHome />;
};

export default Dashboard;
