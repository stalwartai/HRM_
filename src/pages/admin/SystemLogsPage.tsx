import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Shield, Search } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';

export default function SystemLogsPage() {
  const { systemLogs, users } = useData();
  const [typeFilter, setTypeFilter] = useState('');
  const [search, setSearch] = useState('');

  const filtered = systemLogs.filter(log => {
    const matchType = !typeFilter || log.actionType === typeFilter;
    const matchSearch = !search || log.action.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getPerformerName = (id: string) => {
    const user = users.find(u => u.id === id);
    return user ? `${user.firstName} ${user.lastName}` : id;
  };

  const types = [...new Set(systemLogs.map(l => l.actionType))];

  return (
    <div className="logs-page">
      <header className="page-header"><h1><Shield size={24} /> System Logs</h1></header>

      <div className="filters card">
        <div className="search-box"><Search size={18} /><input type="text" placeholder="Search logs..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="form-input type-filter" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Timestamp</th><th>Action</th><th>Type</th><th>Performed By</th><th>Details</th></tr></thead>
            <tbody>
              {filtered.map(log => (
                <tr key={log.id}>
                  <td>{formatDate(log.timestamp, 'MMM dd, yyyy HH:mm')}</td>
                  <td>{log.action}</td>
                  <td><span className={`badge badge-${log.actionType === 'UserManagement' ? 'primary' : log.actionType === 'Payroll' ? 'success' : 'info'}`}>{log.actionType}</span></td>
                  <td>{getPerformerName(log.performedBy)}</td>
                  <td>{log.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .logs-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;align-items:center;gap:var(--spacing-2)}
        .page-header h1{font-size:var(--font-size-2xl);display:flex;align-items:center;gap:var(--spacing-2)}
        .filters{display:flex;gap:var(--spacing-4);padding:var(--spacing-4)}
        .search-box{display:flex;align-items:center;gap:var(--spacing-2);flex:1;padding:var(--spacing-2) var(--spacing-3);border:1px solid var(--gray-200);border-radius:var(--radius-lg);background:var(--gray-50)}
        .search-box input{border:none;background:none;outline:none;flex:1}
        .search-box svg{color:var(--gray-400)}
        .type-filter{width:180px}
      `}</style>
    </div>
  );
}
