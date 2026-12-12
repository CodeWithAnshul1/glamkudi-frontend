import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import PageLoader from '../components/PageLoader';

export default function LoginRoutes({ children }) {
  const { user ,loading} = useAuth();

  if(loading) return <PageLoader />
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}