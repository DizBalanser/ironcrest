import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { questEntryApi, loadoutApi, journalApi } from '../api/endpoints';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const { data: entries } = useQuery({ queryKey: ['quest-entries'], queryFn: () => questEntryApi.list() });
  const { data: loadouts } = useQuery({ queryKey: ['loadouts'], queryFn: () => loadoutApi.list() });
  const { data: journal } = useQuery({ queryKey: ['journal'], queryFn: () => journalApi.list() });
  const profile = user?.knight_profile;
  const questList = entries?.data?.data || [];
  const active = questList.filter(e => e.status === 'registered' || e.status === 'active');

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '0.3rem' }}>⚔️ Knight Dashboard</h1>
      <p style={{ color: 'var(--color-grey)', marginBottom: '2rem' }}>Welcome back, <strong style={{ color: 'var(--color-gold)' }}>{profile?.display_name || user?.name}</strong></p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Rank', value: profile?.rank || 'squire', cls: `rank-${profile?.rank || 'squire'}` },
          { label: 'XP', value: profile?.xp || 0, color: '#A855F7' },
          { label: 'Gold', value: `🪙 ${profile?.gold || 0}`, color: '#F59E0B' },
          { label: 'Active Quests', value: active.length, color: '#3B82F6' },
          { label: 'Loadouts', value: loadouts?.data?.data?.length || 0, color: '#10B981' },
          { label: 'Journal', value: journal?.data?.data?.length || 0, color: '#EF4444' },
        ].map((s, i) => (
          <div key={i} className="card-dark" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: s.color || 'var(--color-parchment)' }}>
              {s.cls ? <span className={s.cls} style={{ padding: '0.2rem 0.6rem', borderRadius: 4, fontSize: '0.9rem', textTransform: 'uppercase' }}>{String(s.value)}</span> : s.value}
            </div>
            <div style={{ color: 'var(--color-grey)', fontSize: '0.8rem', marginTop: '0.3rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Stats bars */}
      {profile && (
        <div className="card-dark" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Base Stats</h3>
          {[
            { label: 'ATK', value: profile.base_atk, max: 30, cls: 'stat-atk' },
            { label: 'DEF', value: profile.base_def, max: 30, cls: 'stat-def' },
            { label: 'AGI', value: profile.base_agi, max: 30, cls: 'stat-agi' },
            { label: 'HP', value: profile.base_hp, max: 200, cls: 'stat-hp' },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                <span style={{ color: 'var(--color-parchment)' }}>{s.label}</span><span style={{ color: 'var(--color-gold)' }}>{s.value}</span>
              </div>
              <div className={`stat-bar ${s.cls}`}><div className="stat-bar-fill" style={{ width: `${(s.value / s.max) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/quests" className="btn-gold">📜 Browse Quests</Link>
        <Link to="/loadouts" className="btn-gold">🛡️ My Loadouts</Link>
        <Link to="/journal" className="btn-gold">📖 Battle Journal</Link>
        <Link to="/my-quests" className="btn-gold">⚔️ My Quests</Link>
        <Link to="/profile" className="btn-crimson" style={{ textDecoration: 'none' }}>👤 Profile</Link>
      </div>
    </div>
  );
}
