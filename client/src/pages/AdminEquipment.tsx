import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi, publicApi } from '../api/endpoints';
import { useState } from 'react';

export default function AdminEquipment() {
  const qc = useQueryClient();
  const { data: eqData, isLoading } = useQuery({ queryKey: ['equipment'], queryFn: () => publicApi.getEquipment() });
  const { data: catData } = useQuery({ queryKey: ['categories'], queryFn: () => publicApi.getCategories() });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category_id: 1, name: '', slot: 'weapon', tier: 'common', atk_bonus: 0, def_bonus: 0, agi_bonus: 0, hp_bonus: 0, weight: 1, description: '' });
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const create = useMutation({ mutationFn: () => adminApi.createEquipment(form), onSuccess: () => { qc.invalidateQueries({ queryKey: ['equipment'] }); setShowForm(false); } });
  const del = useMutation({ mutationFn: (id: number) => adminApi.deleteEquipment(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['equipment'] }) });
  const items = eqData?.data?.data || [];
  const cats = catData?.data || [];

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>⚒️ Admin — Equipment</h1>
        <button className="btn-gold" onClick={() => setShowForm(!showForm)}>+ Add Equipment</button>
      </div>

      {showForm && (
        <div className="card-dark" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
            <input placeholder="Name" className="input input-bordered input-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.name} onChange={e => set('name', e.target.value)} />
            <select className="select select-bordered select-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.slot} onChange={e => set('slot', e.target.value)}>
              {['helmet', 'chest', 'legs', 'weapon', 'shield', 'accessory'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="select select-bordered select-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.tier} onChange={e => set('tier', e.target.value)}>
              {['common', 'uncommon', 'rare', 'legendary'].map(t => <option key={t}>{t}</option>)}
            </select>
            <select className="select select-bordered select-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={form.category_id} onChange={e => set('category_id', Number(e.target.value))}>
              {cats.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {['atk_bonus', 'def_bonus', 'agi_bonus', 'hp_bonus', 'weight'].map(f => (
              <input key={f} type="number" placeholder={f} className="input input-bordered input-sm" style={{ background: 'var(--color-night)', borderColor: 'rgba(201,168,76,0.3)', color: 'var(--color-parchment)' }} value={(form as any)[f]} onChange={e => set(f, Number(e.target.value))} />
            ))}
          </div>
          <button className="btn-gold" style={{ marginTop: '0.75rem' }} onClick={() => create.mutate()}>Create</button>
        </div>
      )}

      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : (
        <div className="overflow-x-auto">
          <table className="table table-xs" style={{ color: 'var(--color-parchment)' }}>
            <thead><tr>
              {['Name', 'Slot', 'Tier', 'ATK', 'DEF', 'AGI', 'HP', 'Wt', 'Actions'].map(h => <th key={h} style={{ color: 'var(--color-gold)' }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {items.map(eq => (
                <tr key={eq.id}>
                  <td className={`tier-${eq.tier}`} style={{ fontWeight: 600 }}>{eq.name}</td>
                  <td>{eq.slot}</td><td>{eq.tier}</td>
                  <td style={{ color: '#EF4444' }}>{eq.atk_bonus}</td>
                  <td style={{ color: '#3B82F6' }}>{eq.def_bonus}</td>
                  <td style={{ color: '#10B981' }}>{eq.agi_bonus}</td>
                  <td style={{ color: '#F59E0B' }}>{eq.hp_bonus}</td>
                  <td>{eq.weight}</td>
                  <td><button className="btn btn-xs btn-error" onClick={() => del.mutate(eq.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
