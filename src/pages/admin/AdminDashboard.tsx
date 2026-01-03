import { useData } from '../../contexts/DataContext';
import { Users, Settings, DollarSign, Shield, Clock } from 'lucide-react';
import { formatDate, getTodayDate } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/calculations';

export default function AdminDashboard() {
  const { users, departments, systemLogs, getPresentTodayCount, payrolls } = useData();
  const today = getTodayDate();

  const stats = [
    { icon: Users, label: 'Total Users', value: users.length, color: 'primary' },
    { icon: Clock, label: 'Present Today', value: getPresentTodayCount(), color: 'success' },
    { icon: DollarSign, label: 'Monthly Payroll', value: formatCurrency(payrolls[0]?.totalGross || 0), color: 'info' },
    { icon: Settings, label: 'Departments', value: departments.length, color: 'warning' },
  ];

  const recentLogs = systemLogs.slice(0, 5);

  return (
    <div className="admin-dashboard">
      <header className="page-header">
        <div><h1>Admin Dashboard</h1><p>{formatDate(today, 'EEEE, MMMM d, yyyy')}</p></div>
      </header>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card card`}>
            <div className={`stat-icon ${s.color}`}><s.icon size={24} /></div>
            <div><span className="stat-value">{s.value}</span><span className="stat-label">{s.label}</span></div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><h3><Shield size={18} /> Recent System Activity</h3></div>
          <div className="card-body">
            {recentLogs.length === 0 ? <p className="empty">No recent activity</p> : (
              <div className="log-list">
                {recentLogs.map(log => (
                  <div key={log.id} className="log-item">
                    <span className="log-action">{log.action}</span>
                    <span className="log-meta">{log.actionType} • {formatDate(log.timestamp, 'MMM dd, HH:mm')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3><Users size={18} /> Users by Role</h3></div>
          <div className="card-body">
            <div className="role-stats">
              <div className="role-item"><span className="role-name">Admin</span><span className="role-count">{users.filter(u => u.role === 'Admin').length}</span></div>
              <div className="role-item"><span className="role-name">HR</span><span className="role-count">{users.filter(u => u.role === 'HR').length}</span></div>
              <div className="role-item"><span className="role-name">Employee</span><span className="role-count">{users.filter(u => u.role === 'Employee').length}</span></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .admin-dashboard{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-1)}
        .page-header p{color:var(--gray-500)}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .stat-icon{width:52px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-xl)}
        .stat-icon.primary{background:var(--primary-100);color:var(--primary-600)}
        .stat-icon.success{background:var(--success-100);color:var(--success-600)}
        .stat-icon.info{background:var(--info-100);color:var(--info-600)}
        .stat-icon.warning{background:var(--warning-100);color:var(--warning-600)}
        .stat-value{display:block;font-size:var(--font-size-2xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .dashboard-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .card-header h3{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-base)}
        .empty{text-align:center;color:var(--gray-500);padding:var(--spacing-4)}
        .log-list{display:flex;flex-direction:column;gap:var(--spacing-3)}
        .log-item{padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-lg)}
        .log-action{display:block;font-weight:500}
        .log-meta{font-size:var(--font-size-sm);color:var(--gray-500)}
        .role-stats{display:flex;flex-direction:column;gap:var(--spacing-3)}
        .role-item{display:flex;justify-content:space-between;padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-lg)}
        .role-name{font-weight:500}
        .role-count{font-weight:700;color:var(--primary-600)}
        @media(max-width:1024px){.stats-grid,.dashboard-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:640px){.stats-grid,.dashboard-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
