import { useParams, Link } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { ArrowLeft, Mail, Phone, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';
import { getInitials, stringToColor } from '../../utils/authUtils';
import { formatCurrency } from '../../utils/calculations';

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getUserById, getLeaveRequestsByUser, getAttendanceByUser } = useData();
  const employee = getUserById(id || '');

  if (!employee) return <div className="p-6"><Link to="/hr/employees" className="btn btn-ghost"><ArrowLeft size={18} /> Back</Link><p className="mt-4">Employee not found</p></div>;

  const leaveRequests = getLeaveRequestsByUser(employee.id);
  const attendances = getAttendanceByUser(employee.id);
  const monthlyAttendance = attendances.filter(a => {
    const d = new Date(a.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const presentDays = monthlyAttendance.filter(a => a.status === 'Present' || a.status === 'Late').length;

  return (
    <div className="employee-detail">
      <Link to="/hr/employees" className="btn btn-ghost mb-4"><ArrowLeft size={18} /> Back to Employees</Link>

      <div className="detail-grid">
        <div className="card profile-card">
          <div className="avatar" style={{ background: stringToColor(employee.firstName) }}>{getInitials(employee.firstName, employee.lastName)}</div>
          <h2>{employee.firstName} {employee.lastName}</h2>
          <p className="designation">{employee.designation}</p>
          <p className="department">{employee.department}</p>
          <span className={`badge badge-${employee.status === 'Active' ? 'success' : 'gray'}`}>{employee.status}</span>
          
          <div className="contact-info">
            <div><Mail size={16} /><span>{employee.email}</span></div>
            <div><Phone size={16} /><span>{employee.phone}</span></div>
            <div><Calendar size={16} /><span>Joined {formatDate(employee.joiningDate)}</span></div>
          </div>
        </div>

        <div className="details-section">
          <div className="card">
            <div className="card-header"><h3>Employment Details</h3></div>
            <div className="card-body">
              <div className="info-grid">
                <div><span className="label">Login ID</span><span className="value">{employee.loginId}</span></div>
                <div><span className="label">Role</span><span className="value">{employee.role}</span></div>
                <div><span className="label">Employee Type</span><span className="value">{employee.employeeType}</span></div>
                <div><span className="label">Work Location</span><span className="value">{employee.workLocation}</span></div>
                <div><span className="label">Gross Salary</span><span className="value">{formatCurrency(employee.grossSalary || 0)}</span></div>
              </div>
            </div>
          </div>

          <div className="stats-row">
            <div className="card stat"><span className="stat-value">{presentDays}</span><span className="stat-label">Present (This Month)</span></div>
            <div className="card stat"><span className="stat-value">{(employee.leaveBalances.paid.total - employee.leaveBalances.paid.used)}</span><span className="stat-label">Paid Leave Left</span></div>
            <div className="card stat"><span className="stat-value">{leaveRequests.length}</span><span className="stat-label">Leave Requests</span></div>
          </div>
        </div>
      </div>

      <style>{`
        .employee-detail{display:flex;flex-direction:column;gap:var(--spacing-4)}
        .mb-4{margin-bottom:var(--spacing-4)}
        .detail-grid{display:grid;grid-template-columns:300px 1fr;gap:var(--spacing-6)}
        .profile-card{padding:var(--spacing-6);text-align:center}
        .avatar{width:80px;height:80px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-size:var(--font-size-2xl);font-weight:600;margin:0 auto var(--spacing-4)}
        .profile-card h2{font-size:var(--font-size-xl);margin-bottom:var(--spacing-1)}
        .profile-card .designation{color:var(--gray-600)}
        .profile-card .department{color:var(--gray-500);font-size:var(--font-size-sm);margin-bottom:var(--spacing-4)}
        .contact-info{margin-top:var(--spacing-6);text-align:left;border-top:1px solid var(--gray-200);padding-top:var(--spacing-4)}
        .contact-info > div{display:flex;align-items:center;gap:var(--spacing-2);padding:var(--spacing-2) 0;font-size:var(--font-size-sm);color:var(--gray-600)}
        .contact-info svg{color:var(--gray-400)}
        .details-section{display:flex;flex-direction:column;gap:var(--spacing-4)}
        .info-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-4)}
        .info-grid > div{display:flex;flex-direction:column;gap:var(--spacing-1)}
        .info-grid .label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .info-grid .value{font-weight:500}
        .stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4)}
        .stat{padding:var(--spacing-4);text-align:center}
        .stat-value{display:block;font-size:var(--font-size-2xl);font-weight:700;color:var(--primary-600)}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        @media(max-width:768px){.detail-grid,.stats-row,.info-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
