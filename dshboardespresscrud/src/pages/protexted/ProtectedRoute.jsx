// /pages/protexted/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import useUser from '../../contexts/useUser'; // ✅ sin llaves

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useUser();

  if (loading) return <div>Cargando contexto...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (requiredRole && user.rol !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;