import { useData } from '../../contexts/DataContext';
import { Building, MapPin, Clock, Calendar, Edit2 } from 'lucide-react';

export default function CompanySettingsPage() {
  const { companySettings, departments, holidays } = useData();

  return (
    <div className="settings-page">
      <header className="page-header"><h1>Company Settings</h1></header>

      <div className="settings-grid">
        <div className="card">
          <div className="card-header"><h3><Building size={18} /> Company Profile</h3><button className="btn btn-ghost btn-sm"><Edit2 size={14} /> Edit</button></div>
          <div className="card-body">
            <div className="info-grid">
              <div><span className="label">Company Name</span><span className="value">{companySettings.name}</span></div>
              <div><span className="label">Industry</span><span className="value">{companySettings.industry}</span></div>
              <div><span className="label">Registration No.</span><span className="value">{companySettings.registrationNumber}</span></div>
              <div><span className="label">Tax ID</span><span className="value">{companySettings.taxId}</span></div>
              <div><span className="label">Email</span><span className="value">{companySettings.email}</span></div>
              <div><span className="label">Phone</span><span className="value">{companySettings.phone}</span></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3><MapPin size={18} /> Address</h3></div>
          <div className="card-body">
            <p>{companySettings.address.line1}</p>
            {companySettings.address.line2 && <p>{companySettings.address.line2}</p>}
            <p>{companySettings.address.city}, {companySettings.address.state}</p>
            <p>{companySettings.address.country} - {companySettings.address.postalCode}</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3><Clock size={18} /> Working Hours</h3></div>
          <div className="card-body">
            <div className="info-grid">
              <div><span className="label">Start Time</span><span className="value">{companySettings.workingHours.startTime}</span></div>
              <div><span className="label">End Time</span><span className="value">{companySettings.workingHours.endTime}</span></div>
              <div><span className="label">Days/Week</span><span className="value">{companySettings.workingHours.workingDaysPerWeek}</span></div>
              <div><span className="label">Grace Period</span><span className="value">{companySettings.workingHours.graceMinutes} mins</span></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Departments ({departments.length})</h3></div>
          <div className="card-body">
            <div className="dept-list">
              {departments.map(d => (
                <div key={d.id} className="dept-item">
                  <span className="dept-name">{d.name}</span>
                  <span className={`badge badge-${d.isActive ? 'success' : 'gray'}`}>{d.isActive ? 'Active' : 'Inactive'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card full-width">
          <div className="card-header"><h3><Calendar size={18} /> Holidays ({holidays.length})</h3></div>
          <div className="card-body">
            <div className="holidays-grid">
              {holidays.map(h => (
                <div key={h.id} className="holiday-item">
                  <span className="holiday-name">{h.name}</span>
                  <span className="holiday-date">{h.date}</span>
                  <span className={`badge badge-${h.type === 'Public' ? 'success' : h.type === 'Company' ? 'info' : 'gray'}`}>{h.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .settings-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header h1{font-size:var(--font-size-2xl)}
        .settings-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .full-width{grid-column:span 2}
        .card-header{display:flex;justify-content:space-between;align-items:center}
        .card-header h3{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-base)}
        .info-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-4)}
        .info-grid > div{display:flex;flex-direction:column;gap:var(--spacing-1)}
        .label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .value{font-weight:500}
        .dept-list{display:flex;flex-direction:column;gap:var(--spacing-2)}
        .dept-item{display:flex;justify-content:space-between;padding:var(--spacing-2) 0;border-bottom:1px solid var(--gray-100)}
        .dept-item:last-child{border-bottom:none}
        .holidays-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-3)}
        .holiday-item{display:flex;flex-direction:column;gap:var(--spacing-1);padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-lg)}
        .holiday-name{font-weight:500}
        .holiday-date{font-size:var(--font-size-sm);color:var(--gray-600)}
        @media(max-width:768px){.settings-grid,.holidays-grid{grid-template-columns:1fr}.full-width{grid-column:span 1}}
      `}</style>
    </div>
  );
}
