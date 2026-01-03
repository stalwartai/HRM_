import { useData } from '../../contexts/DataContext';
import { DollarSign, Users, FileText, Download } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';
import { getMonthName } from '../../utils/dateUtils';

export default function PayrollPage() {
  const { users, salaryStructures, payrolls } = useData();
  const employees = users.filter(u => u.role === 'Employee');
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const totalPayroll = employees.reduce((sum, e) => sum + (e.grossSalary || 50000), 0);

  return (
    <div className="payroll-page">
      <header className="page-header">
        <h1>Payroll Management</h1>
        <button className="btn btn-primary"><FileText size={18} /> Prepare Payroll</button>
      </header>

      <div className="stats-grid">
        <div className="stat-card card"><DollarSign size={24} className="text-primary" /><div><span className="stat-value">{formatCurrency(totalPayroll)}</span><span className="stat-label">Monthly Payroll</span></div></div>
        <div className="stat-card card"><Users size={24} className="text-success" /><div><span className="stat-value">{employees.length}</span><span className="stat-label">Employees</span></div></div>
        <div className="stat-card card"><FileText size={24} className="text-info" /><div><span className="stat-value">{salaryStructures.length}</span><span className="stat-label">Salary Structures</span></div></div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Payroll History</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Month</th><th>Total Gross</th><th>Deductions</th><th>Net Pay</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {payrolls.map(p => (
                <tr key={p.id}>
                  <td>{getMonthName(p.month)} {p.year}</td>
                  <td>{formatCurrency(p.totalGross)}</td>
                  <td>{formatCurrency(p.totalDeductions)}</td>
                  <td>{formatCurrency(p.totalNet)}</td>
                  <td><span className={`badge badge-${p.status === 'Paid' ? 'success' : p.status === 'Approved' ? 'info' : 'warning'}`}>{p.status}</span></td>
                  <td><button className="btn btn-ghost btn-sm"><Download size={14} /> Report</button></td>
                </tr>
              ))}
              <tr>
                <td>{getMonthName(currentMonth)} {currentYear}</td>
                <td>{formatCurrency(totalPayroll)}</td>
                <td>-</td>
                <td>-</td>
                <td><span className="badge badge-gray">Draft</span></td>
                <td><button className="btn btn-primary btn-sm">Prepare</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Employee Salaries</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Employee</th><th>Department</th><th>Gross Salary</th><th>Structure</th></tr></thead>
            <tbody>
              {employees.slice(0, 10).map(e => {
                const structure = salaryStructures.find(s => s.id === e.salaryStructureId);
                return (
                  <tr key={e.id}>
                    <td>{e.firstName} {e.lastName}</td>
                    <td>{e.department}</td>
                    <td>{formatCurrency(e.grossSalary || 50000)}</td>
                    <td>{structure?.name || 'Standard'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .payroll-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4)}
        .stat-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .text-primary{color:var(--primary-600)}
        .text-success{color:var(--success-600)}
        .text-info{color:var(--info-600)}
        .stat-value{display:block;font-size:var(--font-size-2xl);font-weight:700}
        .stat-label{font-size:var(--font-size-sm);color:var(--gray-500)}
        @media(max-width:768px){.stats-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
