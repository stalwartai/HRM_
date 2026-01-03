import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { Search, Plus, Eye } from 'lucide-react';
import { getInitials, stringToColor } from '../../utils/authUtils';
import { getTodayDate } from '../../utils/dateUtils';

export default function EmployeesPage() {
  const { users, departments, getTodayAttendance, leaveRequests } = useData();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  
  const employees = users.filter(u => u.role !== 'Admin');
  const filtered = employees.filter(e => {
    const matchSearch = `${e.firstName} ${e.lastName} ${e.email}`.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || e.department === deptFilter;
    return matchSearch && matchDept;
  });

  // Check if today is a weekend
  const isWeekend = () => {
    const dayOfWeek = new Date().getDay();
    return dayOfWeek === 0 || dayOfWeek === 6;
  };

  // Get employee attendance status for today
  const getEmployeeStatus = (userId: string): 'present' | 'leave' | 'absent' | 'weekend' => {
    // On weekends, show everyone as "weekend" (no status dot or grey)
    if (isWeekend()) {
      return 'weekend';
    }
    
    const today = getTodayDate();
    
    // Check if on approved leave today
    const onLeave = leaveRequests.some(lr => 
      lr.userId === userId && 
      lr.status === 'Approved' &&
      new Date(lr.startDate) <= new Date(today) &&
      new Date(lr.endDate) >= new Date(today)
    );
    if (onLeave) return 'leave';
    
    // Check if checked in today
    const todayAttendance = getTodayAttendance(userId);
    if (todayAttendance?.checkIn) return 'present';
    
    return 'absent';
  };

  const getStatusColor = (status: 'present' | 'leave' | 'absent' | 'weekend') => {
    switch (status) {
      case 'present': return 'var(--success-500)';
      case 'leave': return 'var(--warning-500)';
      case 'absent': return 'var(--error-500)';
      case 'weekend': return 'var(--gray-400)';
    }
  };

  const getStatusLabel = (status: 'present' | 'leave' | 'absent' | 'weekend') => {
    switch (status) {
      case 'present': return 'Present';
      case 'leave': return 'On Leave';
      case 'absent': return 'Not Checked In';
      case 'weekend': return 'Weekend';
    }
  };

  return (
    <div className="employees-page">
      <header className="page-header">
        <h1>Employees</h1>
        <button className="btn btn-primary"><Plus size={18} /> Add Employee</button>
      </header>

      <div className="filters card">
        <div className="search-box"><Search size={18} /><input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="form-input dept-filter" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
          <option value="">All Departments</option>
          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
      </div>

      <div className="employees-grid">
        {filtered.map(e => {
          const status = getEmployeeStatus(e.id);
          return (
            <div key={e.id} className="employee-card card">
              <div className="avatar-container">
                <div className="employee-avatar" style={{ background: stringToColor(e.firstName) }}>
                  {getInitials(e.firstName, e.lastName)}
                </div>
                <div 
                  className="status-dot" 
                  style={{ background: getStatusColor(status) }}
                  title={getStatusLabel(status)}
                />
              </div>
              <h3>{e.firstName} {e.lastName}</h3>
              <p className="designation">{e.designation}</p>
              <p className="department">{e.department}</p>
              <div className="employee-meta">
                <span className={`badge badge-${e.status === 'Active' ? 'success' : 'gray'}`}>{e.status}</span>
                <span className="badge badge-info">{e.role}</span>
              </div>
              <Link to={`/hr/employees/${e.id}`} className="btn btn-secondary btn-sm w-full"><Eye size={14} /> View Profile</Link>
            </div>
          );
        })}
      </div>

      <style>{`
        .employees-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .filters{display:flex;gap:var(--spacing-4);padding:var(--spacing-4)}
        .search-box{display:flex;align-items:center;gap:var(--spacing-2);flex:1;padding:var(--spacing-2) var(--spacing-3);border:1px solid var(--gray-200);border-radius:var(--radius-lg);background:var(--gray-50)}
        .search-box input{border:none;background:none;outline:none;flex:1}
        .search-box svg{color:var(--gray-400)}
        .dept-filter{width:200px}
        .employees-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:var(--spacing-4)}
        .employee-card{padding:var(--spacing-6);text-align:center;position:relative}
        .avatar-container{position:relative;width:fit-content;margin:0 auto var(--spacing-3)}
        .employee-avatar{width:64px;height:64px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-size:var(--font-size-xl);font-weight:600}
        .status-dot{position:absolute;bottom:2px;right:2px;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 0 0 1px rgba(0,0,0,0.1)}
        .employee-card h3{font-size:var(--font-size-base);margin-bottom:var(--spacing-1)}
        .employee-card .designation{color:var(--gray-600);font-size:var(--font-size-sm)}
        .employee-card .department{color:var(--gray-500);font-size:var(--font-size-xs);margin-bottom:var(--spacing-3)}
        .employee-meta{display:flex;justify-content:center;gap:var(--spacing-2);margin-bottom:var(--spacing-4)}
      `}</style>
    </div>
  );
}
