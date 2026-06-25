import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import FormField from '../components/shared/FormField';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="card login-card">
        <div className="login-logo">
          <div
            style={{
              width: 40,
              height: 40,
              background: 'var(--accent)',
              color: 'var(--accent-text)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            CC
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: 1 }}>CINEMACITY</span>
        </div>

        <h2 style={{ margin: '0 0 8px', fontSize: 22, textAlign: 'center' }}>Admin Login</h2>
        <p style={{ margin: '0 0 28px', color: 'var(--text-muted)', fontSize: 14, textAlign: 'center' }}>
          Sign in to manage your cinema
        </p>

        <form onSubmit={handleSubmit} className="form-grid">
          <FormField label="Email" required>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </FormField>

          <FormField label="Password" required>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <IconEyeOff size={18} /> : <IconEye size={18} />}
              </button>
            </div>
          </FormField>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn btn-accent" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
