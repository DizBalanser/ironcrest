import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { questEntryApi } from '../api/endpoints';
import { useState } from 'react';

export default function MyQuests() {
  const [tab, setTab] = useState('active');
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['quest-entries'], queryFn: () => questEntryApi.list() });
  const cancel = useMutation({ mutationFn: (id: number) => questEntryApi.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['quest-entries'] }) });
  const entries = (data?.data?.data || []).filter(e => tab === 'active' ? ['registered', 'active'].includes(e.status) : ['completed', 'failed'].includes(e.status));

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>⚔️ My Quests</h1>
      <div role="tablist" className="tabs tabs-boxed" style={{ background: 'var(--color-stone)', marginBottom: '1.5rem', width: 'fit-content' }}>
        {['active', 'completed'].map(t => <a key={t} role="tab" className={`tab ${tab === t ? 'tab-active' : ''}`} onClick={() => setTab(t)} style={{ color: tab === t ? 'var(--color-gold)' : 'var(--color-grey)', textTransform: 'capitalize' }}>{t}</a>)}
      </div>
      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : entries.length === 0 ? <p style={{ color: 'var(--color-grey)' }}>No {tab} quests</p> : (
        <div className="grid-cards">
          {entries.map(e => (
            <div key={e.id} className="card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>{e.quest?.title || 'Quest'}</h3>
                <span className={`badge badge-sm ${e.status === 'completed' ? 'badge-success' : e.status === 'failed' ? 'badge-error' : 'badge-warning'}`}>{e.status}</span>
              </div>
              {e.party_role && <div style={{ fontSize: '0.8rem', color: 'var(--color-grey)' }}>Role: {e.party_role}</div>}
              <div style={{ fontSize: '0.75rem', color: 'var(--color-grey)', marginBottom: '0.75rem' }}>{e.quest?.difficulty} · {e.quest?.type} · 🪙{e.quest?.reward_gold}</div>
              {e.status === 'registered' && <button className="btn-crimson" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }} onClick={() => cancel.mutate(e.id)}>Cancel</button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
