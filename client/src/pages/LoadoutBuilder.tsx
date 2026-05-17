import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { loadoutApi, publicApi } from '../api/endpoints';
import type { Equipment, LoadoutEquipment } from '../types';

const SLOTS = ['helmet', 'chest', 'legs', 'weapon', 'shield', 'accessory'] as const;
const slotEmoji: Record<string, string> = { helmet: '🪖', chest: '🛡️', legs: '🦿', weapon: '⚔️', shield: '🛡️', accessory: '💍' };

export default function LoadoutBuilder() {
  const { id } = useParams();
  const qc = useQueryClient();
  const { data: loadoutData } = useQuery({ queryKey: ['loadout', id], queryFn: () => loadoutApi.get(Number(id)) });
  const { data: equipData } = useQuery({ queryKey: ['all-equipment'], queryFn: () => publicApi.getEquipment() });
  const [equipped, setEquipped] = useState<Record<string, Equipment | null>>({});
  const [slotFilter, setSlotFilter] = useState('');
  const [tierFilter, setTierFilter] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const loadout = loadoutData?.data?.data;
  const allEquipment = equipData?.data?.data || [];

  // Initialize equipped from loadout data
  useEffect(() => {
    if (loadout?.equipment) {
      const eq: Record<string, Equipment | null> = {};
      SLOTS.forEach(s => eq[s] = null);
      loadout.equipment.forEach((item: LoadoutEquipment) => {
        const fullItem = allEquipment.find(e => e.id === item.id);
        if (fullItem) eq[item.slot] = fullItem;
      });
      setEquipped(eq);
    } else {
      const eq: Record<string, Equipment | null> = {};
      SLOTS.forEach(s => eq[s] = null);
      setEquipped(eq);
    }
  }, [loadout?.equipment, allEquipment]);

  // Filter armory
  const filteredArmory = useMemo(() => {
    return allEquipment.filter(e => {
      if (slotFilter && e.slot !== slotFilter) return false;
      if (tierFilter && e.tier !== tierFilter) return false;
      return true;
    });
  }, [allEquipment, slotFilter, tierFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const items = Object.values(equipped).filter(Boolean) as Equipment[];
    return {
      atk: items.reduce((s, e) => s + e.atk_bonus, 0),
      def: items.reduce((s, e) => s + e.def_bonus, 0),
      agi: items.reduce((s, e) => s + e.agi_bonus, 0),
      hp: items.reduce((s, e) => s + e.hp_bonus, 0),
      weight: items.reduce((s, e) => s + e.weight, 0),
      count: items.length,
    };
  }, [equipped]);

  const combat = Math.min(100, Math.round((stats.atk + stats.def + stats.agi + stats.hp / 5) / 2));

  // Equip an item into a slot
  const equipItem = (item: Equipment) => {
    setEquipped(prev => ({ ...prev, [item.slot]: item }));
    setSaved(false);
  };

  // Remove from slot
  const unequip = (slot: string) => {
    setEquipped(prev => ({ ...prev, [slot]: null }));
    setSaved(false);
  };

  // Save
  const save = useMutation({
    mutationFn: async () => {
      const items = Object.entries(equipped)
        .filter(([, e]) => e !== null)
        .map(([slot, e], i) => ({ equipment_id: e!.id, slot, order_index: i }));
      return loadoutApi.replaceItems(Number(id), items);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['loadout', id] });
      setSaved(true);
    },
  });

  if (!loadout) return <div className="page-container"><span className="loading loading-spinner loading-lg text-gold"></span></div>;

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>⚒️ Loadout Builder</h1>
          <p style={{ color: 'var(--color-grey)', fontSize: '0.9rem' }}>{loadout.title}</p>
        </div>
        <button className="btn-gold" onClick={() => save.mutate()} disabled={save.isPending}>
          {save.isPending ? <span className="loading loading-spinner loading-sm"></span> : saved ? '✅ Saved' : '💾 Save Loadout'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Armory Library */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>📦 Armory Library</h3>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <select className="select select-bordered select-xs" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={slotFilter} onChange={e => setSlotFilter(e.target.value)}>
              <option value="">All Slots</option>
              {SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="select select-bordered select-xs" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }} value={tierFilter} onChange={e => setTierFilter(e.target.value)}>
              <option value="">All Tiers</option>
              {['common', 'uncommon', 'rare', 'legendary'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: 500, overflowY: 'auto' }}>
            {filteredArmory.map(eq => (
              <div key={eq.id} className="card-dark" style={{ padding: '0.75rem', cursor: 'pointer' }} onClick={() => equipItem(eq)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem' }}>{slotEmoji[eq.slot]} <strong className={`tier-${eq.tier}`}>{eq.name}</strong></span>
                  <span className="badge badge-xs badge-outline" style={{ textTransform: 'uppercase' }}>{eq.slot}</span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-grey)', marginTop: '0.25rem' }}>
                  {eq.atk_bonus ? `ATK+${eq.atk_bonus} ` : ''}{eq.def_bonus ? `DEF+${eq.def_bonus} ` : ''}{eq.agi_bonus ? `AGI+${eq.agi_bonus} ` : ''}{eq.hp_bonus ? `HP+${eq.hp_bonus}` : ''}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slot Canvas + Stats */}
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>🗡️ Equipment Slots</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {SLOTS.map(slot => (
              <div key={slot} className={`slot-zone ${equipped[slot] ? 'filled' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
                  <span style={{ fontSize: '1.5rem', width: 40, textAlign: 'center' }}>{slotEmoji[slot]}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-grey)', textTransform: 'uppercase' }}>{slot}</div>
                    {equipped[slot] ? (
                      <div style={{ fontSize: '0.85rem' }}>
                        <strong className={`tier-${equipped[slot]!.tier}`}>{equipped[slot]!.name}</strong>
                        <span style={{ fontSize: '0.7rem', color: 'var(--color-grey)', marginLeft: '0.5rem' }}>
                          {equipped[slot]!.atk_bonus ? `+${equipped[slot]!.atk_bonus}ATK ` : ''}{equipped[slot]!.def_bonus ? `+${equipped[slot]!.def_bonus}DEF ` : ''}
                        </span>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-grey)', fontStyle: 'italic' }}>Empty — click item in armory</span>
                    )}
                  </div>
                  {equipped[slot] && <button onClick={() => unequip(slot)} style={{ background: 'none', border: 'none', color: 'var(--color-crimson)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>}
                </div>
              </div>
            ))}
          </div>

          {/* Live Stats */}
          <div className="card-dark" style={{ padding: '1rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>📊 Stats Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
              <span style={{ color: '#EF4444' }}>⚔️ ATK: <strong>{stats.atk}</strong></span>
              <span style={{ color: '#3B82F6' }}>🛡️ DEF: <strong>{stats.def}</strong></span>
              <span style={{ color: '#10B981' }}>💨 AGI: <strong>{stats.agi}</strong></span>
              <span style={{ color: '#F59E0B' }}>❤️ HP: <strong>+{stats.hp}</strong></span>
              <span style={{ color: 'var(--color-grey)' }}>⚖️ Weight: <strong>{stats.weight}</strong></span>
              <span style={{ color: 'var(--color-grey)' }}>📦 Slots: <strong>{stats.count}/6</strong></span>
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                <span>Combat Readiness</span><span style={{ color: 'var(--color-gold)' }}>{combat}%</span>
              </div>
              <div className="stat-bar">
                <div className="stat-bar-fill" style={{ width: `${combat}%`, background: `linear-gradient(90deg, var(--color-gold-dark), var(--color-gold))` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
