import React, { useState } from 'react';
import { LoginTarget } from '../types';
import { useAuth } from './AuthContext';

interface LoginScreenProps {
  target: LoginTarget;
  onClose: () => void;
  onSuccess: (role: 'admin' | 'ambassador' | 'user' | 'seller') => void;
}

const TARGET_CONFIG: Record<string, { icon: string; title: string; subtitle: string }> = {
  admin: {
    icon: 'ADM',
    title: 'Acesso Administrativo',
    subtitle: 'Gestão global da plataforma Vendifree',
  },
  seller: {
    icon: 'VEN',
    title: 'Acesso Vendedor',
    subtitle: 'Gestão de anúncios e propostas',
  },
  ambassador: {
    icon: 'AMB',
    title: 'Acesso Embaixador',
    subtitle: 'Painel de parceiros e rendimentos',
  },
  user: {
    icon: 'CLI',
    title: 'Acesso Cliente',
    subtitle: 'Área pessoal de reservas e imóveis',
  },
};

export const LoginScreen: React.FC<LoginScreenProps> = ({ target, onClose, onSuccess }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const config = TARGET_CONFIG[target || 'user'];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const user = login(email, password);
      setLoading(false);

      if (!user) {
        setError('Credenciais inválidas. Verifique o e-mail e a password.');
        return;
      }

      if (target && user.role !== target) {
        setError(`Esta conta não tem acesso ao painel de ${target}. A sua conta é do tipo "${user.role}".`);
        return;
      }

      onSuccess(user.role);
    }, 600);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-card" onClick={e => e.stopPropagation()}>
        <button className="login-close-btn" onClick={onClose}>✕</button>
        
        <div className="login-header">
          <div className="login-icon" style={{ fontSize: '0.7rem', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--gold)', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '4px', padding: '0.5rem 1rem' }}>{config.icon}</div>
          <div className="login-title">{config.title}</div>
          <div className="login-subtitle">{config.subtitle}</div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label>E-mail</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              autoFocus
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="login-error">
              ⚠️ {error}
            </div>
          )}

          <button
            id="login-submit"
            type="submit"
            className="login-submit-btn"
            disabled={loading || !email || !password}
          >
            {loading ? '⏳ A verificar...' : '✦ Entrar'}
          </button>
        </form>

        <div className="login-footer-hint">
          <div className="login-demo-creds">
            {target === 'admin' && <span>Demo: admin@usvi.com / admin123</span>}
            {target === 'seller' && <span>Demo: vendas@usvi.com / sell123</span>}
            {target === 'ambassador' && <span>Demo: carlos@usvi-realty.com / amb123</span>}
            {target === 'user' && <span>Demo: alex@email.com / user123</span>}
          </div>
        </div>
      </div>
    </div>
  );
};
