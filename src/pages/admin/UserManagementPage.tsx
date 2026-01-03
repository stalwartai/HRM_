import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { getInitials, stringToColor } from '../../utils/authUtils';
import { formatDate } from '../../utils/dateUtils';

export default function UserManagementPage() {
  const { users } = useData();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const filtered = users.filter(u => {
    const matchSearch = `${u.firstName} ${u.lastName} ${u.email} ${u.loginId}`.toLowerCase().includes(search.toLowerCase());
    const matchRole = !roleFilter || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="user-mgmt">
      <header className="page-header">
        <h1>User Management</h1>
        <button className="btn btn-primary"><Plus size={18} /> Add User</button>
      </header>

      <div className="filters card">
        <div className="search-box"><Search size={18} /><input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="form-input role-filter" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="HR">HR</option>
          <option value="Employee">Employee</option>
        </select>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead><tr><th>User</th><th>Login ID</th><th>Role</th><th>Department</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="avatar" style={{ background: stringToColor(u.firstName) }}>{getInitials(u.firstName, u.lastName)}</div>
                      <div><span className="name">{u.firstName} {u.lastName}</span><span className="email">{u.email}</span></div>
                    </div>
                  </td>
                  <td><code>{u.loginId}</code></td>
                  <td><span className={`badge badge-${u.role === 'Admin' ? 'error' : u.role === 'HR' ? 'info' : 'gray'}`}>{u.role}</span></td>
                  <td>{u.department}</td>
                  <td><span className={`badge badge-${u.status === 'Active' ? 'success' : 'gray'}`}>{u.status}</span></td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-ghost btn-icon btn-sm"><Edit2 size={14} /></button>
                      <button className="btn btn-ghost btn-icon btn-sm text-error"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .user-mgmt{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .filters{display:flex;gap:var(--spacing-4);padding:var(--spacing-4)}
        .search-box{display:flex;align-items:center;gap:var(--spacing-2);flex:1;padding:var(--spacing-2) var(--spacing-3);border:1px solid var(--gray-200);border-radius:var(--radius-lg);background:var(--gray-50)}
        .search-box input{border:none;background:none;outline:none;flex:1}
        .search-box svg{color:var(--gray-400)}
        .role-filter{width:150px}
        .user-cell{display:flex;align-items:center;gap:var(--spacing-3)}
        .avatar{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-size:var(--font-size-sm);font-weight:600}
        .user-cell .name{display:block;font-weight:500}
        .user-cell .email{font-size:var(--font-size-sm);color:var(--gray-500)}
        code{background:var(--gray-100);padding:var(--spacing-1) var(--spacing-2);border-radius:var(--radius-md);font-size:var(--font-size-sm)}
        .actions{display:flex;gap:var(--spacing-1)}
        .text-error{color:var(--error-600)}
      `}</style>
    </div>
  );
}
