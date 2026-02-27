import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate, useLocation } from 'react-router';
import Loader from '../Shared/Loader';

const PrivateRoute = ({children}) => {

const {user,loading} = useAuth();
const location = useLocation();
if(loading){
  return <Loader/>
}
if(!user){
  return <Navigate state={{from : location.pathname}}
  to="/auth/login"></Navigate>
}

  return children ;
};

export default PrivateRoute;