import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/endpoints';

export default function Profile() {
  const { user } = useAuth();
  const profile = user?.knight_profile;
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [msg, setMsg] = useState('');

  const save = useMutation({
    mutationFn: () => authApi.updateKnightProfile({ display_name: displayName, bio }),
    onSuccess: () => setMsg('Profile updated!'),
  });

  return (
    <div className="page-container" style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>👤 Knight Profile</h1>

      {profile && (
        <div className="card-dark" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.3rem' }}>{profile.display_name}</h2>
              <span className={`badge rank-${profile.rank}`} style={{ marginTop: '0.3rem', textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: 4 }}>{profile.rank}</span>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
              <div style={{ color: '#A855F7' }}>⭐ {profile.xp} XP</div>
              <div style={{ color: '#F59E0B' }}>🪙 {profile.gold} Gold</div>
            </div>
          </div>
          {[
            { label: 'ATK', value: profile.base_atk, max: 30, cls: 'stat-atk' },
            { label: 'DEF', value: profile.base_def, max: 30, cls: 'stat-def' },
            { label: 'AGI', value: profile.base_agi, max: 30, cls: 'stat-agi' },
            { label: 'HP', value: profile.base_hp, max: 200, cls: 'stat-hp' },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}><span>{s.label}</span><span style={{ color: 'var(--color-gold)' }}>{s.value}</span></div>
              <div className={`stat-bar ${s.cls}`}><div className="stat-bar-fill" style={{ width: `${(s.value / s.max) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      )}

      <div className="card-dark">
        <h3 style={{ marginBottom: '1rem' }}>Edit Profile</h3>
        {msg && <div className="alert alert-success" style={{ marginBottom: '1rem', fontSize: '0.85rem' }}>{msg}</div>}
        <label className="form-control" style={{ marginBottom: '1rem' }}>
          <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Display Name</span></div>
          <input className="input input-bordered w-full" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={displayName} onChange={e => setDisplayName(e.target.value)} />
        </label>
        <label className="form-control" style={{ marginBottom: '1rem' }}>
          <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Bio</span></div>
          <textarea className="textarea textarea-bordered" rows={3} style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={bio} onChange={e => setBio(e.target.value)} />
        </label>
        <button className="btn-gold" onClick={() => save.mutate()}>Save Changes</button>
      </div>
    </div>
  );
}
