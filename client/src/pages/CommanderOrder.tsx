import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commanderApi } from '../api/endpoints';
import { useState } from 'react';

export default function CommanderOrder() {
  const qc = useQueryClient();
  const { data: orderData, isLoading } = useQuery({ queryKey: ['commander-order'], queryFn: () => commanderApi.myOrder() });
  const { data: rosterData } = useQuery({ queryKey: ['commander-roster'], queryFn: () => commanderApi.roster(), retry: false });
  const { data: questsData } = useQuery({ queryKey: ['commander-quests'], queryFn: () => commanderApi.myQuests() });
  const [showQuestForm, setShowQuestForm] = useState(false);
  const [qf, setQf] = useState({ title: '', description: '', type: 'solo', difficulty: 'easy', min_rank: 'squire', max_party: 1, reward_gold: 100, reward_xp: 50 });
  const setField = (k: string, v: any) => setQf(p => ({ ...p, [k]: v }));

  const postQuest = useMutation({ mutationFn: () => commanderApi.storeQuest(qf), onSuccess: () => { qc.invalidateQueries({ queryKey: ['commander-quests'] }); setShowQuestForm(false); } });
  const delQuest = useMutation({ mutationFn: (id: number) => commanderApi.deleteQuest(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['commander-quests'] }) });

  const order = orderData?.data?.data || orderData?.data;
  const roster = rosterData?.data || [];
  const quests = questsData?.data?.data || [];

  if (isLoading) return <div className="page-container"><span className="loading loading-spinner loading-lg text-gold"></span></div>;

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>🏰 Commander Panel</h1>

      {/* Order Info */}
      {order && (
        <div className="card-dark" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>{order.name}</h3>
          <p style={{ color: 'var(--color-grey)', fontStyle: 'italic', marginBottom: '0.5rem' }}>"{order.motto}"</p>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-grey)' }}>👥 {order.members_count || roster.length} members · {order.is_recruiting ? '✅ Recruiting' : '🚫 Closed'}</div>
        </div>
      )}

      {/* Roster */}
      <div className="card-dark" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>⚔️ Roster</h3>
        {roster.length === 0 ? <p style={{ color: 'var(--color-grey)' }}>No members yet</p> : (
          <div className="overflow-x-auto">
            <table className="table table-xs" style={{ color: 'var(--color-parchment)' }}>
              <thead><tr><th style={{ color: 'var(--color-gold)' }}>Name</th><th style={{ color: 'var(--color-gold)' }}>Rank</th></tr></thead>
              <tbody>
                {roster.map((m: any) => (
                  <tr key={m.id}><td>{m.name}</td><td><span className={`badge badge-xs rank-${m.knight_profile?.rank || 'squire'}`}>{m.knight_profile?.rank || 'squire'}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quests */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>📜 Posted Quests</h3>
        <button className="btn-gold" style={{ fontSize: '0.8rem' }} onClick={() => setShowQuestForm(!showQuestForm)}>+ Post Quest</button>
      </div>
      {showQuestForm && (
        <div className="card-dark" style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <input placeholder="Title" className="input input-bordered input-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={qf.title} onChange={e => setField('title', e.target.value)} />
            <select className="select select-bordered select-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={qf.difficulty} onChange={e => setField('difficulty', e.target.value)}>
              {['easy', 'medium', 'hard', 'elite'].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select className="select select-bordered select-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={qf.type} onChange={e => setField('type', e.target.value)}>
              <option value="solo">Solo</option><option value="party">Party</option>
            </select>
            <input type="number" placeholder="Gold" className="input input-bordered input-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={qf.reward_gold} onChange={e => setField('reward_gold', Number(e.target.value))} />
          </div>
          <textarea placeholder="Description" className="textarea textarea-bordered w-full" rows={2} style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)', marginTop: '0.75rem' }} value={qf.description} onChange={e => setField('description', e.target.value)} />
          <button className="btn-gold" style={{ marginTop: '0.75rem', fontSize: '0.8rem' }} onClick={() => postQuest.mutate()}>Post Quest</button>
        </div>
      )}
      <div className="grid-cards">
        {quests.map(q => (
          <div key={q.id} className="card-dark">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{q.title}</h4>
              <span className={`diff-${q.difficulty}`} style={{ fontSize: '0.75rem', fontWeight: 700 }}>{q.difficulty}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-grey)', marginBottom: '0.5rem' }}>🪙 {q.reward_gold} · ⭐ {q.reward_xp} XP · 📋 {q.entries_count || 0} entries</div>
            <button className="btn-crimson" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }} onClick={() => delQuest.mutate(q.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
