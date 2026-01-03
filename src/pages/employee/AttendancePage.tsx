import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Clock, CheckCircle, XCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate, formatTime, formatHours, getMonthName } from '../../utils/dateUtils';

export default function AttendancePage() {
  const { currentUser } = useAuth();
  const { getAttendanceByUser } = useData();
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  
  const attendances = currentUser ? getAttendanceByUser(currentUser.id, month, year) : [];
  
  const stats = {
    present: attendances.filter(a => a.status === 'Present' || a.status === 'Late').length,
    absent: attendances.filter(a => a.status === 'Absent').length,
    late: attendances.filter(a => a.status === 'Late').length,
    leave: attendances.filter(a => a.status === 'OnLeave').length,
  };

  const prevMonth = () => { if (month === 1) { setMonth(12); setYear(year - 1); } else setMonth(month - 1); };
  const nextMonth = () => { if (month === 12) { setMonth(1); setYear(year + 1); } else setMonth(month + 1); };

  return (
    <div className="attendance-page">
      <header className="page-header">
        <h1>My Attendance</h1>
        <div className="month-nav">
          <button className="btn btn-ghost btn-icon" onClick={prevMonth}><ChevronLeft size={20} /></button>
          <span className="month-label">{getMonthName(month)} {year}</span>
          <button className="btn btn-ghost btn-icon" onClick={nextMonth}><ChevronRight size={20} /></button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card card"><div className="stat-icon success"><CheckCircle size={20} /></div><div><span className="stat-value">{stats.present}</span><span className="stat-label">Present</span></div></div>
        <div className="stat-card card"><div className="stat-icon error"><XCircle size={20} /></div><div><span className="stat-value">{stats.absent}</span><span className="stat-label">Absent</span></div></div>
        <div className="stat-card card"><div className="stat-icon warning"><AlertCircle size={20} /></div><div><span className="stat-value">{stats.late}</span><span className="stat-label">Late</span></div></div>
        <div className="stat-card card"><div className="stat-icon info"><Clock size={20} /></div><div><span className="stat-value">{stats.leave}</span><span className="stat-label">On Leave</span></div></div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Attendance Records</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Date</th><th>Status</th><th>Check In</th><th>Check Out</th><th>Working Hours</th></tr></thead>
            <tbody>
              {attendances.filter(a => a.status !== 'Weekend' && a.status !== 'Holiday').map(att => (
                <tr key={att.id}>
                  <td>{formatDate(att.date, 'EEE, MMM dd')}</td>
                  <td><span className={`badge badge-${att.status === 'Present' ? 'success' : att.status === 'Late' ? 'warning' : att.status === 'Absent' ? 'error' : 'info'}`}>{att.status}</span></td>
                  <td>{att.checkIn ? formatTime(att.checkIn) : '-'}</td>
                  <td>{att.checkOut ? formatTime(att.checkOut) : '-'}</td>
                  <td>{att.workingHours ? formatHours(att.workingHours) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .attendance-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .month-nav{display:flex;align-items:center;gap:var(--spacing-2)}
        .month-label{font-weight:600;min-width:140px;text-align:center}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-4)}
        .stat-icon{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-lg)}
        .stat-icon.success{background:var(--success-100);color:var(--success-600)}
        .stat-icon.error{background:var(--error-100);color:var(--error-600)}
        .stat-icon.warning{background:var(--warning-100);color:var(--warning-600)}
        .stat-icon.info{background:var(--info-100);color:var(--info-600)}
        .stat-value{display:block;font-size:var(--font-size-xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .text-success{color:var(--success-600)}
        .text-warning{color:var(--warning-600)}
        .text-error{color:var(--error-600)}
        .text-info{color:var(--info-600)}
        @media(max-width:768px){.stats-grid{grid-template-columns:repeat(2,1fr)}}
      `}</style>
    </div>
  );
}
