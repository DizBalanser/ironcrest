import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/endpoints';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Quests() {
  const [diff, setDiff] = useState('');
  const [type, setType] = useState('');
  const { data, isLoading } = useQuery({ queryKey: ['quests', diff, type], queryFn: () => publicApi.getQuests({ ...(diff && { difficulty: diff }), ...(type && { type }) }) });
  const quests = data?.data?.data || [];

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📜 Quest Board</h1>
      <p style={{ color: 'var(--color-grey)', marginBottom: '1.5rem' }}>Browse available quests and prove your valor</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <select className="select select-bordered select-sm" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={diff} onChange={e => setDiff(e.target.value)}>
          <option value="">All Difficulties</option>
          {['easy', 'medium', 'hard', 'elite'].map(d => <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
        </select>
        <select className="select select-bordered select-sm" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={type} onChange={e => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="solo">Solo</option>
          <option value="party">Party</option>
        </select>
      </div>

      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : (
        <div className="grid-cards">
          {quests.map(q => (
            <div key={q.id} className="card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{q.title}</h3>
                <span className={`badge badge-sm diff-${q.difficulty}`} style={{ fontWeight: 700, textTransform: 'uppercase' }}>{q.difficulty}</span>
              </div>
              <p style={{ color: 'var(--color-grey)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{q.description.slice(0, 100)}...</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-outline" style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold)' }}>🪙 {q.reward_gold}</span>
                <span className="badge badge-outline" style={{ borderColor: '#A855F7', color: '#A855F7' }}>⭐ {q.reward_xp} XP</span>
                <span className="badge badge-outline">{q.type === 'party' ? `🛡️ Party (${q.max_party})` : '⚔️ Solo'}</span>
                <span className={`badge badge-sm rank-${q.min_rank}`} style={{ padding: '0.2rem 0.5rem', borderRadius: 4, fontSize: '0.7rem' }}>{q.min_rank}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-grey)' }}>👑 {q.commander?.name || 'System'}</span>
                <Link to={`/register-quest/${q.id}`} className="btn-gold" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }}>Register →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
