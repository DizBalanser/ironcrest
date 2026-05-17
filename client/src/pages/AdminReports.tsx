import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../api/endpoints';

export default function AdminReports() {
  const { data, isLoading } = useQuery({ queryKey: ['admin-reports'], queryFn: () => adminApi.getReports() });
  const r = data?.data;

  if (isLoading) return <div className="page-container"><span className="loading loading-spinner loading-lg text-gold"></span></div>;

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>📊 Admin — Reports</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {[
          { label: 'Total Users', value: r?.total_users, color: '#3B82F6', emoji: '👥' },
          { label: 'Knights', value: r?.total_knights, color: '#10B981', emoji: '⚔️' },
          { label: 'Total Quests', value: r?.total_quests, color: '#F59E0B', emoji: '📜' },
          { label: 'Active Quests', value: r?.active_quests, color: '#A855F7', emoji: '🔥' },
          { label: 'Completed', value: r?.completed_entries, color: '#34D399', emoji: '✅' },
          { label: 'Equipment', value: r?.total_equipment, color: '#EF4444', emoji: '🛡️' },
        ].map((s, i) => (
          <div key={i} className="card-dark" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem' }}>{s.emoji}</div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: s.color }}>{s.value || 0}</div>
            <div style={{ color: 'var(--color-grey)', fontSize: '0.85rem' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
