import { useData } from '../../contexts/DataContext';
import { DollarSign, CheckCircle, XCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';
import { getMonthName } from '../../utils/dateUtils';

export default function PayrollApprovalsPage() {
  const { payrolls } = useData();
  const pendingPayrolls = payrolls.filter(p => p.status === 'Submitted');

  return (
    <div className="payroll-approvals">
      <header className="page-header"><h1>Payroll Approvals</h1></header>

      {pendingPayrolls.length === 0 ? (
        <div className="card empty-state">
          <DollarSign size={48} />
          <h3>No Pending Approvals</h3>
          <p>All payrolls have been processed.</p>
        </div>
      ) : (
        <div className="payrolls-list">
          {pendingPayrolls.map(p => (
            <div key={p.id} className="card payroll-card">
              <div className="payroll-header">
                <h3>{getMonthName(p.month)} {p.year} Payroll</h3>
                <span className="badge badge-warning">{p.status}</span>
              </div>
              <div className="payroll-stats">
                <div><span className="label">Total Gross</span><span className="value">{formatCurrency(p.totalGross)}</span></div>
                <div><span className="label">Deductions</span><span className="value">{formatCurrency(p.totalDeductions)}</span></div>
                <div><span className="label">Net Amount</span><span className="value">{formatCurrency(p.totalNet)}</span></div>
              </div>
              <div className="payroll-actions">
                <button className="btn btn-success"><CheckCircle size={16} /> Approve</button>
                <button className="btn btn-danger"><XCircle size={16} /> Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="card-header"><h3>Payroll History</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Period</th><th>Total Amount</th><th>Status</th><th>Approved By</th></tr></thead>
            <tbody>
              {payrolls.filter(p => p.status === 'Paid' || p.status === 'Approved').map(p => (
                <tr key={p.id}>
                  <td>{getMonthName(p.month)} {p.year}</td>
                  <td>{formatCurrency(p.totalNet)}</td>
                  <td><span className="badge badge-success">{p.status}</span></td>
                  <td>{p.approvedBy || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .payroll-approvals{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl)}
        .empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:var(--spacing-12);text-align:center;color:var(--gray-500)}
        .empty-state svg{margin-bottom:var(--spacing-4)}
        .empty-state h3{margin-bottom:var(--spacing-2)}
        .payroll-card{padding:var(--spacing-6)}
        .payroll-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--spacing-4)}
        .payroll-header h3{font-size:var(--font-size-lg)}
        .payroll-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4);margin-bottom:var(--spacing-6);padding:var(--spacing-4);background:var(--gray-50);border-radius:var(--radius-lg)}
        .payroll-stats > div{text-align:center}
        .payroll-stats .label{display:block;font-size:var(--font-size-sm);color:var(--gray-500)}
        .payroll-stats .value{font-size:var(--font-size-lg);font-weight:700}
        .payroll-actions{display:flex;gap:var(--spacing-3)}
      `}</style>
    </div>
  );
}
