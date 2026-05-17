import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { loadoutApi } from '../api/endpoints';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Loadouts() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['loadouts'], queryFn: () => loadoutApi.list() });
  const [title, setTitle] = useState('');
  const [showModal, setShowModal] = useState(false);
  const create = useMutation({ mutationFn: (t: string) => loadoutApi.create({ title: t }), onSuccess: () => { qc.invalidateQueries({ queryKey: ['loadouts'] }); setShowModal(false); setTitle(''); } });
  const remove = useMutation({ mutationFn: (id: number) => loadoutApi.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['loadouts'] }) });
  const loadouts = data?.data?.data || [];

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>🛡️ My Loadouts</h1>
        <button className="btn-gold" onClick={() => setShowModal(true)}>+ New Loadout</button>
      </div>

      {showModal && (
        <div className="card-dark" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'end' }}>
          <label className="form-control" style={{ flex: 1 }}>
            <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Loadout Name</span></div>
            <input className="input input-bordered w-full" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. PvP Tank Build" />
          </label>
          <button className="btn-gold" onClick={() => create.mutate(title)} disabled={!title}>Create</button>
          <button className="btn-crimson" onClick={() => setShowModal(false)}>Cancel</button>
        </div>
      )}

      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : loadouts.length === 0 ? <p style={{ color: 'var(--color-grey)' }}>No loadouts yet. Create one!</p> : (
        <div className="grid-cards">
          {loadouts.map(l => (
            <div key={l.id} className="card-dark">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{l.title}</h3>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                <span style={{ color: '#EF4444' }}>⚔️ ATK {l.total_atk}</span>
                <span style={{ color: '#3B82F6' }}>🛡️ DEF {l.total_def}</span>
                <span style={{ color: 'var(--color-grey)' }}>⚖️ {l.total_weight}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/loadouts/${l.id}`} className="btn-gold" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }}>Open Builder</Link>
                <button className="btn-crimson" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }} onClick={() => remove.mutate(l.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
