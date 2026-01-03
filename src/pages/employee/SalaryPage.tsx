import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { DollarSign, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency, calculateSalaryBreakdown } from '../../utils/calculations';
import { getMonthName } from '../../utils/dateUtils';

export default function SalaryPage() {
  const { currentUser } = useAuth();
  const { salaryStructures } = useData();
  
  const structure = salaryStructures.find(s => s.id === currentUser?.salaryStructureId) || salaryStructures[0];
  const breakdown = structure ? calculateSalaryBreakdown(structure) : null;
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  return (
    <div className="salary-page">
      <header className="page-header">
        <h1>My Salary</h1>
        <button className="btn btn-secondary"><Download size={18} /> Download Payslip</button>
      </header>

      <div className="summary-grid">
        <div className="summary-card card gross"><DollarSign size={24} /><div><span className="value">{formatCurrency(currentUser?.grossSalary || structure?.grossSalary || 0)}</span><span className="label">Gross Salary</span></div></div>
        <div className="summary-card card earnings"><TrendingUp size={24} /><div><span className="value">{formatCurrency(breakdown?.totalEarnings || 0)}</span><span className="label">Total Earnings</span></div></div>
        <div className="summary-card card deductions"><TrendingDown size={24} /><div><span className="value">{formatCurrency(breakdown?.totalDeductions || 0)}</span><span className="label">Total Deductions</span></div></div>
        <div className="summary-card card net"><DollarSign size={24} /><div><span className="value">{formatCurrency(breakdown?.netSalary || 0)}</span><span className="label">Net Salary</span></div></div>
      </div>

      <div className="breakdown-grid">
        <div className="card">
          <div className="card-header"><h3>Earnings</h3></div>
          <div className="card-body">
            <table className="breakdown-table">
              <tbody>
                {breakdown?.earnings.map((e, i) => (
                  <tr key={i}><td>{e.name}</td><td className="amount">{formatCurrency(e.amount)}</td></tr>
                ))}
                <tr className="total"><td>Total Earnings</td><td className="amount">{formatCurrency(breakdown?.totalEarnings || 0)}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><h3>Deductions</h3></div>
          <div className="card-body">
            <table className="breakdown-table">
              <tbody>
                {breakdown?.deductions.map((d, i) => (
                  <tr key={i}><td>{d.name}</td><td className="amount">{formatCurrency(d.amount)}</td></tr>
                ))}
                <tr className="total"><td>Total Deductions</td><td className="amount">{formatCurrency(breakdown?.totalDeductions || 0)}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3>Payslip History</h3></div>
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Month</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {[...Array(3)].map((_, i) => {
                const m = currentMonth - i - 1 > 0 ? currentMonth - i - 1 : 12 + (currentMonth - i - 1);
                const y = currentMonth - i - 1 > 0 ? currentYear : currentYear - 1;
                return (
                  <tr key={i}>
                    <td>{getMonthName(m)} {y}</td>
                    <td>{formatCurrency(breakdown?.grossSalary || 0)}</td>
                    <td>{formatCurrency(breakdown?.totalDeductions || 0)}</td>
                    <td>{formatCurrency(breakdown?.netSalary || 0)}</td>
                    <td><span className="badge badge-success">Paid</span></td>
                    <td><button className="btn btn-ghost btn-sm"><Download size={14} /> Download</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .salary-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .summary-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-4)}
        .summary-card{display:flex;align-items:center;gap:var(--spacing-4);padding:var(--spacing-6)}
        .summary-card.gross{background:linear-gradient(135deg,var(--primary-500),var(--primary-600));color:white}
        .summary-card.earnings{background:var(--success-50)}
        .summary-card.earnings svg{color:var(--success-600)}
        .summary-card.deductions{background:var(--error-50)}
        .summary-card.deductions svg{color:var(--error-600)}
        .summary-card.net{background:linear-gradient(135deg,var(--gray-800),var(--gray-900));color:white}
        .summary-card .value{display:block;font-size:var(--font-size-xl);font-weight:700}
        .summary-card .label{font-size:var(--font-size-sm);opacity:0.8}
        .breakdown-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .breakdown-table{width:100%}
        .breakdown-table td{padding:var(--spacing-3) 0;border-bottom:1px solid var(--gray-100)}
        .breakdown-table .amount{text-align:right;font-weight:500}
        .breakdown-table .total{font-weight:600;border-top:2px solid var(--gray-200)}
        .breakdown-table .total td{border-bottom:none}
        @media(max-width:1024px){.summary-grid,.breakdown-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:640px){.summary-grid,.breakdown-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
