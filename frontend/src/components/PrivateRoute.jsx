import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { useState, useEffect } from 'react';

export default function PrivateRoute({ children }) {
  const { accessToken, loading: authLoading } = useAuth();
  const [validating, setValidating] = useState(true);
  const [valid, setValid] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setValidating(false);
      setValid(false);
      return;
    }

    authService
      .getMe()
      .then(() => {
        setValid(true);
      })
      .catch(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setValid(false);
      })
      .finally(() => setValidating(false));
  }, [accessToken]);

  if (authLoading || validating) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)' }}>
        <div className="skeleton" style={{ width: 120, height: 20 }} />
      </div>
    );
  }

  if (!localStorage.getItem('accessToken') || !valid) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
