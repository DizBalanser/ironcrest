import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/endpoints';
import { useState } from 'react';

export default function Armory() {
  const [slot, setSlot] = useState('');
  const [tier, setTier] = useState('');
  const { data, isLoading } = useQuery({ queryKey: ['equipment', slot, tier], queryFn: () => publicApi.getEquipment({ ...(slot && { slot }), ...(tier && { tier }) }) });
  const items = data?.data?.data || [];
  const slots = ['helmet', 'chest', 'legs', 'weapon', 'shield', 'accessory'];
  const tiers = ['common', 'uncommon', 'rare', 'legendary'];
  const slotEmoji: Record<string, string> = { helmet: '🪖', chest: '🛡️', legs: '🦿', weapon: '⚔️', shield: '🛡️', accessory: '💍' };

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏛️ Armory</h1>
      <p style={{ color: 'var(--color-grey)', marginBottom: '1.5rem' }}>Browse equipment for your loadout builds</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <select className="select select-bordered select-sm" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={slot} onChange={e => setSlot(e.target.value)}>
          <option value="">All Slots</option>
          {slots.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select className="select select-bordered select-sm" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={tier} onChange={e => setTier(e.target.value)}>
          <option value="">All Tiers</option>
          {tiers.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
      </div>

      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : (
        <div className="grid-cards">
          {items.map(eq => (
            <div key={eq.id} className="card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>{slotEmoji[eq.slot] || '⚙️'} {eq.name}</h3>
                <span className={`tier-${eq.tier}`} style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', border: '1px solid', padding: '0.1rem 0.4rem', borderRadius: 4 }}>{eq.tier}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '0.5rem' }}>
                <span className="badge badge-xs badge-outline">{eq.slot}</span>
                <span className="badge badge-xs badge-outline">{eq.category?.name}</span>
              </div>
              <p style={{ color: 'var(--color-grey)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{eq.description || 'No description'}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.3rem', fontSize: '0.8rem' }}>
                {eq.atk_bonus !== 0 && <span style={{ color: '#EF4444' }}>⚔️ ATK {eq.atk_bonus > 0 ? '+' : ''}{eq.atk_bonus}</span>}
                {eq.def_bonus !== 0 && <span style={{ color: '#3B82F6' }}>🛡️ DEF {eq.def_bonus > 0 ? '+' : ''}{eq.def_bonus}</span>}
                {eq.agi_bonus !== 0 && <span style={{ color: '#10B981' }}>💨 AGI {eq.agi_bonus > 0 ? '+' : ''}{eq.agi_bonus}</span>}
                {eq.hp_bonus !== 0 && <span style={{ color: '#F59E0B' }}>❤️ HP {eq.hp_bonus > 0 ? '+' : ''}{eq.hp_bonus}</span>}
                <span style={{ color: 'var(--color-grey)' }}>⚖️ Weight: {eq.weight}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
