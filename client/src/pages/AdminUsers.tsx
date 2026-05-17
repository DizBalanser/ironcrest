import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../api/endpoints';

export default function AdminUsers() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-users'], queryFn: () => adminApi.getUsers() });
  const update = useMutation({ mutationFn: ({ id, data: d }: { id: number; data: any }) => adminApi.updateUser(id, d), onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }) });
  const del = useMutation({ mutationFn: (id: number) => adminApi.deleteUser(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-users'] }) });
  const users = data?.data || [];

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>👑 Admin — Users</h1>
      {isLoading ? <span className="loading loading-spinner loading-lg text-gold"></span> : (
        <div className="overflow-x-auto">
          <table className="table" style={{ color: 'var(--color-parchment)' }}>
            <thead><tr>
              {['Name', 'Email', 'Role', 'Rank', 'Active', 'Actions'].map(h => <th key={h} style={{ color: 'var(--color-gold)' }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td style={{ fontSize: '0.8rem' }}>{u.email}</td>
                  <td>
                    <select className="select select-bordered select-xs" style={{ background: 'var(--color-stone)', color: 'var(--color-parchment)', borderColor: 'rgba(201,168,76,0.3)' }}
                      value={u.role} onChange={e => update.mutate({ id: u.id, data: { role: e.target.value } })}>
                      {['knight', 'commander', 'admin'].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td><span className={`badge badge-xs rank-${u.knight_profile?.rank || 'squire'}`}>{u.knight_profile?.rank || 'squire'}</span></td>
                  <td>
                    <input type="checkbox" className="toggle toggle-sm toggle-warning" checked={u.is_active}
                      onChange={e => update.mutate({ id: u.id, data: { is_active: e.target.checked } })} />
                  </td>
                  <td><button className="btn btn-xs btn-error" onClick={() => del.mutate(u.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
