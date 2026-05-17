import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await login(email, password); navigate('/dashboard'); } catch { setError('Invalid credentials'); }
  };

  return (
    <div className="page-container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '4rem' }}>
      <div className="card-dark" style={{ width: '100%', maxWidth: 420 }}>
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.8rem' }}>⚔️ Enter the Realm</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-grey)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Sign in to your knight's account</p>
        {error && <div className="alert alert-error" style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label className="form-control w-full" style={{ marginBottom: '1rem' }}>
            <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Email</span></div>
            <input type="email" className="input input-bordered w-full" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={email} onChange={e => setEmail(e.target.value)} required />
          </label>
          <label className="form-control w-full" style={{ marginBottom: '1.5rem' }}>
            <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Password</span></div>
            <input type="password" className="input input-bordered w-full" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={password} onChange={e => setPassword(e.target.value)} required />
          </label>
          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '0.75rem', fontSize: '1rem' }}>Sign In</button>
        </form>
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(201,168,76,0.05)', borderRadius: 8, border: '1px solid rgba(201,168,76,0.15)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-gold)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Demo Accounts</p>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-grey)' }}>
            <div>Admin: warden@ironcrest.com</div>
            <div>Knight: sir.marcus@example.com</div>
            <div>Commander: commander.aldric@ironcrest.com</div>
            <div>Password: password</div>
          </div>
        </div>
      </div>
    </div>
  );
}
