import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Clock, Calendar, DollarSign, Bell, CheckCircle } from 'lucide-react';
import { formatDate, formatTime, formatHours, getTodayDate } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/calculations';

export default function EmployeeDashboard() {
  const { currentUser } = useAuth();
  const { getTodayAttendance, getLeaveRequestsByUser, checkIn, checkOut } = useData();
  
  const today = getTodayDate();
  const todayAttendance = currentUser ? getTodayAttendance(currentUser.id) : undefined;
  const leaveRequests = currentUser ? getLeaveRequestsByUser(currentUser.id) : [];
  const pendingLeaves = leaveRequests.filter(lr => lr.status === 'Pending');

  const handleCheckIn = () => currentUser && checkIn(currentUser.id);
  const handleCheckOut = () => currentUser && checkOut(currentUser.id);

  const stats = [
    { label: 'Paid Leave Balance', value: `${(currentUser?.leaveBalances.paid.total || 0) - (currentUser?.leaveBalances.paid.used || 0)} days`, icon: Calendar, color: 'primary' },
    { label: 'Sick Leave Balance', value: `${(currentUser?.leaveBalances.sick.total || 0) - (currentUser?.leaveBalances.sick.used || 0)} days`, icon: Calendar, color: 'success' },
    { label: 'Pending Requests', value: pendingLeaves.length, icon: Bell, color: 'warning' },
    { label: 'This Month Salary', value: formatCurrency(currentUser?.grossSalary || 0), icon: DollarSign, color: 'info' },
  ];

  return (
    <div className="employee-dashboard">
      <header className="page-header">
        <div>
          <h1>Welcome back, {currentUser?.firstName}!</h1>
          <p>{formatDate(today, 'EEEE, MMMM d, yyyy')}</p>
        </div>
      </header>

      {/* Attendance Card */}
      <div className="attendance-card card">
        <div className="attendance-content">
          <div className="attendance-status">
            <Clock size={24} />
            <div>
              <h3>Today's Attendance</h3>
              <p className="attendance-date">{formatDate(today, 'MMM dd, yyyy')}</p>
            </div>
          </div>
          <div className="attendance-times">
            <div className="time-block">
              <span className="time-label">Check In</span>
              <span className="time-value">{todayAttendance?.checkIn ? formatTime(todayAttendance.checkIn) : '--:--'}</span>
            </div>
            <div className="time-block">
              <span className="time-label">Check Out</span>
              <span className="time-value">{todayAttendance?.checkOut ? formatTime(todayAttendance.checkOut) : '--:--'}</span>
            </div>
            <div className="time-block">
              <span className="time-label">Working Hours</span>
              <span className="time-value">{todayAttendance?.workingHours ? formatHours(todayAttendance.workingHours) : '--'}</span>
            </div>
          </div>
          <div className="attendance-action">
            {!todayAttendance?.checkIn ? (
              <button className="btn btn-primary btn-lg" onClick={handleCheckIn}>
                <CheckCircle size={18} /> Check In
              </button>
            ) : !todayAttendance?.checkOut ? (
              <button className="btn btn-secondary btn-lg" onClick={handleCheckOut}>
                <CheckCircle size={18} /> Check Out
              </button>
            ) : (
              <div className="completed-badge">
                <CheckCircle size={18} /> Day Completed
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className={`stat-card card ${stat.color}`}>
            <div className={`stat-icon ${stat.color}`}><stat.icon size={20} /></div>
            <div className="stat-content">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Leave Requests */}
      <div className="card">
        <div className="card-header"><h3>Recent Leave Requests</h3></div>
        <div className="card-body">
          {leaveRequests.length === 0 ? (
            <p className="empty-state">No leave requests yet</p>
          ) : (
            <table className="table">
              <thead>
                <tr><th>Request ID</th><th>Type</th><th>Date</th><th>Days</th><th>Status</th></tr>
              </thead>
              <tbody>
                {leaveRequests.slice(0, 5).map(lr => (
                  <tr key={lr.id}>
                    <td>{lr.requestId}</td>
                    <td>{lr.leaveType}</td>
                    <td>{formatDate(lr.startDate)} - {formatDate(lr.endDate)}</td>
                    <td>{lr.totalDays}</td>
                    <td><span className={`badge badge-${lr.status === 'Approved' ? 'success' : lr.status === 'Pending' ? 'warning' : 'error'}`}>{lr.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <style>{`
        .employee-dashboard{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-1)}
        .page-header p{color:var(--gray-500)}
        .attendance-card{background:linear-gradient(135deg,var(--primary-600),var(--primary-700));color:white}
        .attendance-content{display:flex;align-items:center;justify-content:space-between;padding:var(--spacing-6);flex-wrap:wrap;gap:var(--spacing-6)}
        .attendance-status{display:flex;align-items:center;gap:var(--spacing-3)}
        .attendance-status h3{font-size:var(--font-size-lg);margin-bottom:var(--spacing-1)}
        .attendance-date{opacity:0.8;font-size:var(--font-size-sm)}
        .attendance-times{display:flex;gap:var(--spacing-8)}
        .time-block{text-align:center}
        .time-label{display:block;font-size:var(--font-size-xs);opacity:0.8;margin-bottom:var(--spacing-1)}
        .time-value{font-size:var(--font-size-xl);font-weight:600}
        .attendance-action .btn-primary{background:white;color:var(--primary-700)}
        .attendance-action .btn-secondary{background:rgba(255,255,255,0.2);color:white;border-color:rgba(255,255,255,0.3)}
        .completed-badge{display:flex;align-items:center;gap:var(--spacing-2);padding:var(--spacing-2) var(--spacing-4);background:rgba(255,255,255,0.2);border-radius:var(--radius-full)}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .stat-icon{width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-lg)}
        .stat-icon.primary{background:var(--primary-100);color:var(--primary-600)}
        .stat-icon.success{background:var(--success-100);color:var(--success-600)}
        .stat-icon.warning{background:var(--warning-100);color:var(--warning-600)}
        .stat-icon.info{background:var(--info-100);color:var(--info-600)}
        .stat-value{display:block;font-size:var(--font-size-xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .empty-state{text-align:center;color:var(--gray-500);padding:var(--spacing-8)}
        @media(max-width:1024px){.stats-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:640px){.stats-grid{grid-template-columns:1fr}.attendance-content{flex-direction:column;text-align:center}}
      `}</style>
    </div>
  );
}
