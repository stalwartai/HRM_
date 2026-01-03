import { useData } from '../../contexts/DataContext';
import { Users, Clock, Calendar, AlertTriangle } from 'lucide-react';
import { formatDate, getTodayDate } from '../../utils/dateUtils';

export default function HRDashboard() {
  const { users, getPendingLeaveRequests, getPresentTodayCount, getAbsentTodayCount, getOnLeaveTodayCount, getEmployeeCount } = useData();
  const pendingLeaves = getPendingLeaveRequests();
  const today = getTodayDate();

  const stats = [
    { icon: Users, label: 'Total Employees', value: getEmployeeCount(), color: 'primary' },
    { icon: Clock, label: 'Present Today', value: getPresentTodayCount(), color: 'success' },
    { icon: AlertTriangle, label: 'Absent Today', value: getAbsentTodayCount(), color: 'error' },
    { icon: Calendar, label: 'On Leave', value: getOnLeaveTodayCount(), color: 'warning' },
  ];

  return (
    <div className="hr-dashboard">
      <header className="page-header">
        <div><h1>HR Dashboard</h1><p>{formatDate(today, 'EEEE, MMMM d, yyyy')}</p></div>
      </header>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card card ${s.color}`}>
            <div className={`stat-icon ${s.color}`}><s.icon size={24} /></div>
            <div><span className="stat-value">{s.value}</span><span className="stat-label">{s.label}</span></div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><h3><Calendar size={18} /> Pending Leave Requests</h3></div>
          <div className="card-body">
            {pendingLeaves.length === 0 ? (
              <p className="empty">No pending requests</p>
            ) : (
              <div className="request-list">
                {pendingLeaves.slice(0, 5).map(lr => {
                  const user = users.find(u => u.id === lr.userId);
                  return (
                    <div key={lr.id} className="request-item">
                      <div className="request-info">
                        <span className="name">{user?.firstName} {user?.lastName}</span>
                        <span className="details">{lr.leaveType} • {lr.totalDays} days • {formatDate(lr.startDate)} - {formatDate(lr.endDate)}</span>
                      </div>
                      <span className="badge badge-warning">Pending</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3><Users size={18} /> Recent Employees</h3></div>
          <div className="card-body">
            <div className="employee-list">
              {users.filter(u => u.role === 'Employee').slice(0, 5).map(u => (
                <div key={u.id} className="employee-item">
                  <div className="avatar">{u.firstName[0]}{u.lastName[0]}</div>
                  <div className="info">
                    <span className="name">{u.firstName} {u.lastName}</span>
                    <span className="dept">{u.department} • {u.designation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hr-dashboard{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-1)}
        .page-header p{color:var(--gray-500)}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .stat-icon{width:52px;height:52px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-xl)}
        .stat-icon.primary{background:var(--primary-100);color:var(--primary-600)}
        .stat-icon.success{background:var(--success-100);color:var(--success-600)}
        .stat-icon.error{background:var(--error-100);color:var(--error-600)}
        .stat-icon.warning{background:var(--warning-100);color:var(--warning-600)}
        .stat-value{display:block;font-size:var(--font-size-2xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .dashboard-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .card-header h3{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-base)}
        .empty{color:var(--gray-500);text-align:center;padding:var(--spacing-4)}
        .request-list,.employee-list{display:flex;flex-direction:column;gap:var(--spacing-3)}
        .request-item{display:flex;justify-content:space-between;align-items:center;padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-lg)}
        .request-info .name{display:block;font-weight:500}
        .request-info .details{font-size:var(--font-size-sm);color:var(--gray-500)}
        .employee-item{display:flex;align-items:center;gap:var(--spacing-3);padding:var(--spacing-2)}
        .avatar{width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:var(--primary-100);color:var(--primary-700);border-radius:50%;font-weight:600;font-size:var(--font-size-sm)}
        .employee-item .info .name{display:block;font-weight:500}
        .employee-item .info .dept{font-size:var(--font-size-sm);color:var(--gray-500)}
        @media(max-width:1024px){.stats-grid,.dashboard-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:640px){.stats-grid,.dashboard-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
