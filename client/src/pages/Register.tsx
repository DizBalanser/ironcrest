import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
  const [error, setError] = useState('');
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await register(form.name, form.email, form.password, form.password_confirmation); navigate('/dashboard'); }
    catch (err: any) { setError(err.response?.data?.message || 'Registration failed'); }
  };

  return (
    <div className="page-container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '4rem' }}>
      <div className="card-dark" style={{ width: '100%', maxWidth: 420 }}>
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.8rem' }}>🛡️ Join the Order</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-grey)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Create your knight account</p>
        {error && <div className="alert alert-error" style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {['name', 'email', 'password', 'password_confirmation'].map(field => (
            <label key={field} className="form-control w-full" style={{ marginBottom: '1rem' }}>
              <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>{field.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}</span></div>
              <input type={field.includes('password') ? 'password' : field === 'email' ? 'email' : 'text'} className="input input-bordered w-full" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={(form as any)[field]} onChange={e => set(field, e.target.value)} required />
            </label>
          ))}
          <button type="submit" className="btn-gold" style={{ width: '100%', padding: '0.75rem', fontSize: '1rem', marginTop: '0.5rem' }}>Create Account</button>
        </form>
      </div>
    </div>
  );
}
