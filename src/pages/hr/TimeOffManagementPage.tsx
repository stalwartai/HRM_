import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';

export default function TimeOffManagementPage() {
  const { currentUser } = useAuth();
  const { users, leaveRequests, approveLeave, rejectLeave } = useData();
  const pending = leaveRequests.filter(lr => lr.status === 'Pending');
  const recent = leaveRequests.filter(lr => lr.status !== 'Pending').slice(0, 10);

  const handleApprove = (id: string) => currentUser && approveLeave(id, currentUser.id, 'Approved');
  const handleReject = (id: string) => currentUser && rejectLeave(id, currentUser.id, 'Rejected due to business requirements');

  const getUser = (userId: string) => users.find(u => u.id === userId);

  return (
    <div className="timeoff-mgmt">
      <header className="page-header"><h1>Time Off Management</h1></header>

      <div className="card">
        <div className="card-header"><h3><Clock size={18} /> Pending Requests ({pending.length})</h3></div>
        <div className="card-body">
          {pending.length === 0 ? <p className="empty">No pending requests</p> : (
            <div className="request-list">
              {pending.map(lr => {
                const user = getUser(lr.userId);
                return (
                  <div key={lr.id} className="request-card">
                    <div className="request-info">
                      <div className="user-info">
                        <div className="avatar">{user?.firstName[0]}{user?.lastName[0]}</div>
                        <div>
                          <span className="name">{user?.firstName} {user?.lastName}</span>
                          <span className="dept">{user?.department}</span>
                        </div>
                      </div>
                      <div className="leave-details">
                        <span className="type">{lr.leaveType} Leave</span>
                        <span className="dates">{formatDate(lr.startDate)} - {formatDate(lr.endDate)} ({lr.totalDays} days)</span>
                        <span className="reason">{lr.reason}</span>
                      </div>
                    </div>
                    <div className="request-actions">
                      <button className="btn btn-success btn-sm" onClick={() => handleApprove(lr.id)}><CheckCircle size={16} /> Approve</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleReject(lr.id)}><XCircle size={16} /> Reject</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Recent Decisions</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Employee</th><th>Type</th><th>Days</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {recent.map(lr => {
                const user = getUser(lr.userId);
                return (
                  <tr key={lr.id}>
                    <td>{user?.firstName} {user?.lastName}</td>
                    <td>{lr.leaveType}</td>
                    <td>{lr.totalDays}</td>
                    <td><span className={`badge badge-${lr.status === 'Approved' ? 'success' : 'error'}`}>{lr.status}</span></td>
                    <td>{formatDate(lr.approvedOn || lr.appliedOn)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .timeoff-mgmt{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl)}
        .card-header h3{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-base)}
        .empty{text-align:center;color:var(--gray-500);padding:var(--spacing-6)}
        .request-list{display:flex;flex-direction:column;gap:var(--spacing-4)}
        .request-card{display:flex;justify-content:space-between;align-items:start;padding:var(--spacing-4);background:var(--gray-50);border-radius:var(--radius-lg);gap:var(--spacing-4)}
        .user-info{display:flex;align-items:center;gap:var(--spacing-3);margin-bottom:var(--spacing-3)}
        .avatar{width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:var(--primary-100);color:var(--primary-700);border-radius:50%;font-weight:600}
        .user-info .name{display:block;font-weight:500}
        .user-info .dept{font-size:var(--font-size-sm);color:var(--gray-500)}
        .leave-details{display:flex;flex-direction:column;gap:var(--spacing-1)}
        .leave-details .type{font-weight:500;color:var(--primary-600)}
        .leave-details .dates{font-size:var(--font-size-sm)}
        .leave-details .reason{font-size:var(--font-size-sm);color:var(--gray-600)}
        .request-actions{display:flex;gap:var(--spacing-2);flex-shrink:0}
        @media(max-width:768px){.request-card{flex-direction:column}.request-actions{width:100%}.request-actions .btn{flex:1}}
      `}</style>
    </div>
  );
}
