import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { journalApi, publicApi } from '../api/endpoints';
import { useState } from 'react';

const moods = [
  { val: 'victorious', emoji: '🏆', label: 'Victorious' },
  { val: 'brave', emoji: '🛡️', label: 'Brave' },
  { val: 'weary', emoji: '😓', label: 'Weary' },
  { val: 'defeated', emoji: '💀', label: 'Defeated' },
];

export default function Journal() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['journal'], queryFn: () => journalApi.list() });
  const { data: questsData } = useQuery({ queryKey: ['quests'], queryFn: () => publicApi.getQuests() });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', mood: 'brave', notes: '', quest_id: '', entry_date: new Date().toISOString().split('T')[0] });
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const create = useMutation({
    mutationFn: () => journalApi.create({ ...form, quest_id: form.quest_id ? Number(form.quest_id) : null }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['journal'] }); setShowForm(false); setForm({ title: '', mood: 'brave', notes: '', quest_id: '', entry_date: new Date().toISOString().split('T')[0] }); },
  });
  const remove = useMutation({ mutationFn: (id: number) => journalApi.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['journal'] }) });
  const entries = data?.data?.data || [];
  const quests = questsData?.data?.data || [];

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>📖 Battle Journal</h1>
        <button className="btn-gold" onClick={() => setShowForm(!showForm)}>+ New Entry</button>
      </div>

      {showForm && (
        <div className="card-dark" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>New Journal Entry</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <label className="form-control">
              <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Title</span></div>
              <input className="input input-bordered" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.title} onChange={e => set('title', e.target.value)} />
            </label>
            <label className="form-control">
              <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Date</span></div>
              <input type="date" className="input input-bordered" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.entry_date} onChange={e => set('entry_date', e.target.value)} />
            </label>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            {moods.map(m => (
              <button key={m.val} className={form.mood === m.val ? 'btn-gold' : 'btn-crimson'} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => set('mood', m.val)}>
                {m.emoji} {m.label}
              </button>
            ))}
          </div>
          <label className="form-control" style={{ marginBottom: '1rem' }}>
            <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Linked Quest (optional)</span></div>
            <select className="select select-bordered" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.quest_id} onChange={e => set('quest_id', e.target.value)}>
              <option value="">None</option>
              {quests.map(q => <option key={q.id} value={q.id}>{q.title}</option>)}
            </select>
          </label>
          <label className="form-control" style={{ marginBottom: '1rem' }}>
            <div className="label"><span className="label-text" style={{ color: 'var(--color-gold)' }}>Notes</span></div>
            <textarea className="textarea textarea-bordered" rows={3} style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.notes} onChange={e => set('notes', e.target.value)} />
          </label>
          <button className="btn-gold" onClick={() => create.mutate()} disabled={!form.title}>Save Entry</button>
        </div>
      )}

      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : entries.length === 0 ? <p style={{ color: 'var(--color-grey)' }}>Your journal is empty.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {entries.map(e => (
            <div key={e.id} className="card-dark" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>{moods.find(m => m.val === e.mood)?.emoji}</span>
                  <h3 style={{ margin: 0, fontSize: '1rem' }}>{e.title}</h3>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-grey)', marginBottom: '0.3rem' }}>{e.entry_date} {e.quest?.title ? `· 📜 ${e.quest.title}` : ''}</div>
                {e.notes && <p style={{ fontSize: '0.85rem', color: 'var(--color-parchment)', margin: 0 }}>{e.notes}</p>}
              </div>
              <button onClick={() => remove.mutate(e.id)} style={{ background: 'none', border: 'none', color: 'var(--color-crimson)', cursor: 'pointer' }}>🗑️</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
