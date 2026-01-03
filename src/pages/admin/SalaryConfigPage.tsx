import { useData } from '../../contexts/DataContext';
import { Plus, Edit2 } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';

export default function SalaryConfigPage() {
  const { salaryStructures } = useData();

  return (
    <div className="salary-config">
      <header className="page-header">
        <h1>Salary Configuration</h1>
        <button className="btn btn-primary"><Plus size={18} /> Add Structure</button>
      </header>

      <div className="structures-grid">
        {salaryStructures.map(s => (
          <div key={s.id} className="card structure-card">
            <div className="structure-header">
              <h3>{s.name}</h3>
              <button className="btn btn-ghost btn-icon btn-sm"><Edit2 size={14} /></button>
            </div>
            <p className="description">{s.description}</p>
            <div className="structure-meta">
              <span className="gross">{formatCurrency(s.grossSalary)}</span>
              <span className={`badge badge-${s.isActive ? 'success' : 'gray'}`}>{s.isActive ? 'Active' : 'Inactive'}</span>
            </div>
            <div className="components">
              <h4>Earnings</h4>
              {s.components.filter(c => c.type === 'Earning').map((c, i) => (
                <div key={i} className="component-item">
                  <span>{c.name}</span>
                  <span>{c.calculationType === 'Fixed' ? formatCurrency(c.value) : `${c.value}% of ${c.basis}`}</span>
                </div>
              ))}
              <h4>Deductions</h4>
              {s.components.filter(c => c.type === 'Deduction').map((c, i) => (
                <div key={i} className="component-item deduction">
                  <span>{c.name}</span>
                  <span>{c.calculationType === 'Fixed' ? formatCurrency(c.value) : `${c.value}% of ${c.basis}`}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .salary-config{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .structures-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .structure-card{padding:var(--spacing-6)}
        .structure-header{display:flex;justify-content:space-between;align-items:start;margin-bottom:var(--spacing-2)}
        .structure-header h3{font-size:var(--font-size-lg)}
        .description{color:var(--gray-600);font-size:var(--font-size-sm);margin-bottom:var(--spacing-4)}
        .structure-meta{display:flex;align-items:center;gap:var(--spacing-3);margin-bottom:var(--spacing-4);padding-bottom:var(--spacing-4);border-bottom:1px solid var(--gray-200)}
        .gross{font-size:var(--font-size-xl);font-weight:700;color:var(--primary-600)}
        .components h4{font-size:var(--font-size-sm);color:var(--gray-500);margin:var(--spacing-3) 0 var(--spacing-2)}
        .component-item{display:flex;justify-content:space-between;padding:var(--spacing-2) 0;font-size:var(--font-size-sm);border-bottom:1px solid var(--gray-100)}
        .component-item.deduction span:last-child{color:var(--error-600)}
        @media(max-width:768px){.structures-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
