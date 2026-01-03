import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { formatDate, formatTime, formatHours, getTodayDate } from '../../utils/dateUtils';
import { getInitials, stringToColor } from '../../utils/authUtils';

export default function AttendanceManagementPage() {
  const { users, getAttendanceByDate } = useData();
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  
  const attendances = getAttendanceByDate(selectedDate);
  const employees = users.filter(u => u.role !== 'Admin');

  const getEmployeeAttendance = (userId: string) => attendances.find(a => a.userId === userId);

  const statuses = {
    present: employees.filter(e => { const a = getEmployeeAttendance(e.id); return a && (a.status === 'Present' || a.status === 'Late'); }).length,
    absent: employees.filter(e => { const a = getEmployeeAttendance(e.id); return !a || a.status === 'Absent'; }).length,
    late: employees.filter(e => { const a = getEmployeeAttendance(e.id); return a && a.status === 'Late'; }).length,
  };

  return (
    <div className="attendance-mgmt">
      <header className="page-header">
        <h1>Attendance Management</h1>
        <input type="date" className="form-input date-input" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
      </header>

      <div className="stats-grid">
        <div className="stat-card card"><div className="stat-icon success"><CheckCircle size={20} /></div><div><span className="stat-value">{statuses.present}</span><span className="stat-label">Present</span></div></div>
        <div className="stat-card card"><div className="stat-icon error"><XCircle size={20} /></div><div><span className="stat-value">{statuses.absent}</span><span className="stat-label">Absent</span></div></div>
        <div className="stat-card card"><div className="stat-icon warning"><AlertCircle size={20} /></div><div><span className="stat-value">{statuses.late}</span><span className="stat-label">Late</span></div></div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Attendance Board - {formatDate(selectedDate, 'EEEE, MMMM d, yyyy')}</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Employee</th><th>Department</th><th>Status</th><th>Check In</th><th>Check Out</th><th>Hours</th></tr></thead>
            <tbody>
              {employees.map(e => {
                const att = getEmployeeAttendance(e.id);
                return (
                  <tr key={e.id}>
                    <td><div className="employee-cell"><div className="avatar" style={{ background: stringToColor(e.firstName) }}>{getInitials(e.firstName, e.lastName)}</div><span>{e.firstName} {e.lastName}</span></div></td>
                    <td>{e.department}</td>
                    <td><span className={`badge badge-${att?.status === 'Present' ? 'success' : att?.status === 'Late' ? 'warning' : 'error'}`}>{att?.status || 'Absent'}</span></td>
                    <td>{att?.checkIn ? formatTime(att.checkIn) : '-'}</td>
                    <td>{att?.checkOut ? formatTime(att.checkOut) : '-'}</td>
                    <td>{att?.workingHours ? formatHours(att.workingHours) : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .attendance-mgmt{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .date-input{width:180px}
        .stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-4)}
        .stat-icon{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-lg)}
        .stat-icon.success{background:var(--success-100);color:var(--success-600)}
        .stat-icon.error{background:var(--error-100);color:var(--error-600)}
        .stat-icon.warning{background:var(--warning-100);color:var(--warning-600)}
        .stat-value{display:block;font-size:var(--font-size-xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .employee-cell{display:flex;align-items:center;gap:var(--spacing-2)}
        .avatar{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-size:var(--font-size-xs);font-weight:600}
      `}</style>
    </div>
  );
}
