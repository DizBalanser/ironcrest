import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { publicApi, orderApi } from '../api/endpoints';
import { useAuth } from '../contexts/AuthContext';

export default function Orders() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['orders'], queryFn: () => publicApi.getOrders() });
  const join = useMutation({ mutationFn: (id: number) => orderApi.join(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }) });
  const leave = useMutation({ mutationFn: (id: number) => orderApi.leave(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }) });
  const orders = data?.data?.data || [];

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>🏰 Orders</h1>
      <div className="grid-cards">
        {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> :
          orders.map(o => (
            <div key={o.id} className="card-dark">
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{o.name}</h3>
              <p style={{ color: 'var(--color-grey)', fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '0.5rem' }}>"{o.motto}"</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-grey)', marginBottom: '0.75rem' }}>
                <div>👑 Commander: {o.commander?.name}</div>
                <div>👥 Members: {o.members_count}</div>
                <div>{o.is_recruiting ? <span style={{ color: '#34D399' }}>✅ Recruiting</span> : <span style={{ color: '#EF4444' }}>🚫 Closed</span>}</div>
              </div>
              {user && o.is_recruiting && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-gold" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }} onClick={() => join.mutate(o.id)}>Join</button>
                  <button className="btn-crimson" style={{ fontSize: '0.75rem', padding: '0.3rem 0.8rem' }} onClick={() => leave.mutate(o.id)}>Leave</button>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
