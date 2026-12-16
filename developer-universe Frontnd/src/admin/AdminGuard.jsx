
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getAdminProfile } from '../services/api';
import AdminLayout from './AdminLayout';

export default function AdminGuard() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    getAdminProfile()
      .then(() => {
        if (active) setStatus('authenticated');
      })
      .catch(() => {
        if (active) setStatus('unauthenticated');
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#080b18',
        color: '#ffffff',
        fontSize: '15px'
      }}>
        Verifying administrator access...
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout />;
}
