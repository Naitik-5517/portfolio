import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useDocumentMeta } from '@/hooks';

const AdminDashboard: React.FC = () => {
  useDocumentMeta('Admin Dashboard');
  const { isAuth } = useAuth();

  if (!isAuth) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Admin Dashboard</h1>
      <p className="text-center text-text-secondary">Admin panel content coming soon...</p>
    </div>
  );
};

export default AdminDashboard;
