import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/endpoints';
import { GiSwordBrandish, GiShield, GiScrollUnfurled } from 'react-icons/gi';

export default function Home() {
  const { data: quests } = useQuery({ queryKey: ['quests'], queryFn: () => publicApi.getQuests() });
  const { data: orders } = useQuery({ queryKey: ['orders'], queryFn: () => publicApi.getOrders() });

  const featured = (quests?.data?.data || []).slice(0, 3);
  const topOrders = (orders?.data?.data || []).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '5rem 2rem 3rem', background: 'linear-gradient(180deg, rgba(201,168,76,0.08) 0%, transparent 100%)' }}>
        <GiSwordBrandish size={64} color="#C9A84C" style={{ marginBottom: '1rem' }} />
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1rem', lineHeight: 1.2 }}>
          Forge Your Legend
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-grey)', maxWidth: 600, margin: '0 auto 2rem' }}>
          Join the realm of IronCrest. Create your knight, join an order, conquer quests, and build legendary loadouts.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn-gold" style={{ fontSize: '1rem', padding: '0.8rem 2rem' }}>⚔️ Begin Your Journey</Link>
          <Link to="/quests" className="btn-crimson" style={{ fontSize: '1rem', padding: '0.8rem 2rem', textDecoration: 'none' }}>📜 View Quests</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="page-container" style={{ paddingTop: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { icon: <GiSwordBrandish size={32} />, label: 'Active Quests', value: quests?.data?.data?.length || 0 },
            { icon: <GiShield size={32} />, label: 'Orders', value: orders?.data?.data?.length || 0 },
            { icon: <GiScrollUnfurled size={32} />, label: 'Difficulty Levels', value: '4 Tiers' },
          ].map((s, i) => (
            <div key={i} className="card-dark" style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--color-gold)', marginBottom: '0.5rem' }}>{s.icon}</div>
              <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-parchment)' }}>{s.value}</div>
              <div style={{ color: 'var(--color-grey)', fontSize: '0.85rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Quests */}
      <section className="page-container" style={{ paddingTop: 0 }}>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>⚔️ Featured Quests</h2>
        <div className="grid-cards">
          {featured.map(q => (
            <div key={q.id} className="card-dark">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{q.title}</h3>
                <span className={`badge badge-sm diff-${q.difficulty}`} style={{ textTransform: 'uppercase', fontWeight: 700 }}>{q.difficulty}</span>
              </div>
              <p style={{ color: 'var(--color-grey)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{q.description.slice(0, 80)}...</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>🪙 {q.reward_gold} gold</span>
                <span>⭐ {q.reward_xp} XP</span>
                <span>{q.type === 'party' ? '🛡️ Party' : '⚔️ Solo'}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Orders Leaderboard */}
      <section className="page-container">
        <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>🏰 Orders Leaderboard</h2>
        <div className="grid-cards">
          {topOrders.map((o, i) => (
            <div key={o.id} className="card-dark">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', color: i === 0 ? '#F59E0B' : i === 1 ? '#9CA3AF' : '#CD7F32' }}>#{i + 1}</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{o.name}</h3>
                  <span style={{ color: 'var(--color-grey)', fontSize: '0.8rem' }}>{o.motto}</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-grey)' }}>
                <span>👥 {o.members_count} members</span>
                <span>👑 {o.commander?.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
