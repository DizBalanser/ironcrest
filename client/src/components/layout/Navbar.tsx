import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useState } from 'react';
import { GiSwordBrandish } from 'react-icons/gi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); navigate('/'); };

  return (
    <nav style={{ background: 'linear-gradient(90deg, var(--color-night), var(--color-steel))', borderBottom: '1px solid rgba(201,168,76,0.25)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <GiSwordBrandish size={28} color="#C9A84C" />
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--color-gold)', fontWeight: 700 }}>IronCrest</span>
        </Link>

        <button className="mobile-toggle btn-gold" onClick={() => setOpen(!open)} style={{ padding: '0.3rem 0.6rem', fontSize: '1.2rem' }}>☰</button>

        <div className={`nav-links ${open ? 'open' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/quests" style={{ color: 'var(--color-parchment)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Quests</Link>
          <Link to="/armory" style={{ color: 'var(--color-parchment)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Armory</Link>
          <Link to="/orders" style={{ color: 'var(--color-parchment)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Orders</Link>

          {user && (
            <>
              <Link to="/dashboard" style={{ color: 'var(--color-gold)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Dashboard</Link>
              {(user.role === 'commander' || user.role === 'admin') && (
                <Link to="/commander/order" style={{ color: 'var(--color-gold-light)', textDecoration: 'none', fontSize: '0.9rem' }}>Commander</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin/users" style={{ color: 'var(--color-crimson-light)', textDecoration: 'none', fontSize: '0.9rem' }}>Admin</Link>
              )}
              <span style={{ color: 'var(--color-grey)', fontSize: '0.85rem' }}>{user.name}</span>
              <button onClick={handleLogout} className="btn btn-sm btn-outline" style={{ borderColor: 'var(--color-crimson)', color: 'var(--color-crimson)' }}>Logout</button>
            </>
          )}
          {!user && (
            <>
              <Link to="/login" className="btn-gold" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>Login</Link>
              <Link to="/register" className="btn-crimson" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem', textDecoration: 'none' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
