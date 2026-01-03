import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { User, Briefcase, FileText, Shield, DollarSign, Plus, X, Save, Edit2, Lock } from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';
import { getInitials, stringToColor } from '../../utils/authUtils';
import { formatCurrency, calculateSalaryBreakdown } from '../../utils/calculations';
import type { User as UserType } from '../../types';

type TabType = 'resume' | 'private' | 'salary' | 'security';

export default function MyProfilePage() {
  const { currentUser, updateCurrentUser, updatePassword } = useAuth();
  const { salaryStructures } = useData();
  const [activeTab, setActiveTab] = useState<TabType>('resume');
  const [editing, setEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');
  
  // Form states for different tabs
  const [resumeForm, setResumeForm] = useState({
    about: currentUser?.about || '',
    skills: currentUser?.skills || [],
    interests: currentUser?.interests || [],
  });
  
  const [privateForm, setPrivateForm] = useState({
    phone: currentUser?.phone || '',
    dateOfBirth: currentUser?.dateOfBirth || '',
    maritalStatus: currentUser?.maritalStatus || '',
    bloodGroup: currentUser?.bloodGroup || '',
    nationality: currentUser?.nationality || '',
    personalEmail: currentUser?.personalEmail || '',
  });
  
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [securityError, setSecurityError] = useState('');
  const [securitySuccess, setSecuritySuccess] = useState('');

  const handleSaveResume = () => {
    updateCurrentUser(resumeForm);
    setEditing(false);
  };
  
  const handleSavePrivate = () => {
    updateCurrentUser(privateForm as Partial<UserType>);
    setEditing(false);
  };
  
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');
    setSecuritySuccess('');
    
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      setSecurityError('New passwords do not match');
      return;
    }
    if (securityForm.newPassword.length < 8) {
      setSecurityError('Password must be at least 8 characters');
      return;
    }
    
    const success = updatePassword(securityForm.currentPassword, securityForm.newPassword);
    if (success) {
      setSecuritySuccess('Password changed successfully!');
      setSecurityForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      setSecurityError('Current password is incorrect');
    }
  };
  
  const addSkill = () => {
    if (newSkill.trim() && !resumeForm.skills.includes(newSkill.trim())) {
      setResumeForm({ ...resumeForm, skills: [...resumeForm.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };
  
  const removeSkill = (skill: string) => {
    setResumeForm({ ...resumeForm, skills: resumeForm.skills.filter(s => s !== skill) });
  };
  
  const addInterest = () => {
    if (newInterest.trim() && !resumeForm.interests.includes(newInterest.trim())) {
      setResumeForm({ ...resumeForm, interests: [...resumeForm.interests, newInterest.trim()] });
      setNewInterest('');
    }
  };
  
  const removeInterest = (interest: string) => {
    setResumeForm({ ...resumeForm, interests: resumeForm.interests.filter(i => i !== interest) });
  };

  if (!currentUser) return null;

  const structure = salaryStructures.find(s => s.id === currentUser?.salaryStructureId) || salaryStructures[0];
  const breakdown = structure ? calculateSalaryBreakdown(structure, currentUser?.grossSalary) : null;
  const isAdmin = currentUser.role === 'Admin';
  const isHR = currentUser.role === 'HR';
  const canViewSalary = isAdmin || isHR;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'resume', label: 'Resume', icon: <FileText size={16} /> },
    { id: 'private', label: 'Private Info', icon: <User size={16} /> },
    ...(canViewSalary ? [{ id: 'salary' as TabType, label: 'Salary Info', icon: <DollarSign size={16} /> }] : []),
    { id: 'security', label: 'Security', icon: <Shield size={16} /> },
  ];

  return (
    <div className="profile-page">
      <header className="page-header">
        <h1>My Profile</h1>
        {(activeTab === 'resume' || activeTab === 'private') && (
          !editing ? (
            <button className="btn btn-secondary" onClick={() => setEditing(true)}><Edit2 size={16} /> Edit</button>
          ) : (
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={activeTab === 'resume' ? handleSaveResume : handleSavePrivate}><Save size={16} /> Save</button>
              <button className="btn btn-ghost" onClick={() => setEditing(false)}><X size={16} /> Cancel</button>
            </div>
          )
        )}
      </header>

      <div className="profile-layout">
        {/* Profile Card */}
        <div className="card profile-card">
          <div className="profile-avatar" style={{ background: stringToColor(currentUser.firstName) }}>
            {getInitials(currentUser.firstName, currentUser.lastName)}
          </div>
          <h2>{currentUser.firstName} {currentUser.lastName}</h2>
          <p className="designation">{currentUser.designation}</p>
          <p className="department">{currentUser.department}</p>
          <div className="badge badge-success">{currentUser.status}</div>
          <div className="profile-meta">
            <div className="meta-item"><span className="label">Login ID</span><span className="value">{currentUser.loginId}</span></div>
            <div className="meta-item"><span className="label">Email</span><span className="value">{currentUser.email}</span></div>
            <div className="meta-item"><span className="label">Location</span><span className="value">{currentUser.workLocation}</span></div>
          </div>
        </div>

        {/* Tabs Content */}
        <div className="profile-content">
          <div className="tabs-nav">
            {tabs.map(tab => (
              <button 
                key={tab.id} 
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => { setActiveTab(tab.id); setEditing(false); }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Resume Tab */}
          {activeTab === 'resume' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header"><h3>About</h3></div>
                <div className="card-body">
                  {editing ? (
                    <textarea 
                      className="form-input about-textarea" 
                      rows={4} 
                      placeholder="Tell us about yourself..."
                      value={resumeForm.about} 
                      onChange={e => setResumeForm({...resumeForm, about: e.target.value})}
                    />
                  ) : (
                    <p className="about-text">{currentUser.about || 'No description added yet.'}</p>
                  )}
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3>Skills</h3></div>
                <div className="card-body">
                  <div className="tags-list">
                    {resumeForm.skills.map(skill => (
                      <span key={skill} className="tag">
                        {skill}
                        {editing && <button className="tag-remove" onClick={() => removeSkill(skill)}><X size={12} /></button>}
                      </span>
                    ))}
                    {resumeForm.skills.length === 0 && !editing && <span className="empty-text">No skills added yet</span>}
                  </div>
                  {editing && (
                    <div className="add-tag-row">
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Add a skill" 
                        value={newSkill}
                        onChange={e => setNewSkill(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      />
                      <button className="btn btn-secondary btn-sm" onClick={addSkill}><Plus size={14} /> Add</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3>Interests & Hobbies</h3></div>
                <div className="card-body">
                  <div className="tags-list">
                    {resumeForm.interests.map(interest => (
                      <span key={interest} className="tag tag-interest">
                        {interest}
                        {editing && <button className="tag-remove" onClick={() => removeInterest(interest)}><X size={12} /></button>}
                      </span>
                    ))}
                    {resumeForm.interests.length === 0 && !editing && <span className="empty-text">No interests added yet</span>}
                  </div>
                  {editing && (
                    <div className="add-tag-row">
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Add an interest" 
                        value={newInterest}
                        onChange={e => setNewInterest(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                      />
                      <button className="btn btn-secondary btn-sm" onClick={addInterest}><Plus size={14} /> Add</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3><Briefcase size={16} /> Employment Details</h3></div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item"><span className="label">Employee Type</span><span className="value">{currentUser.employeeType}</span></div>
                    <div className="info-item"><span className="label">Department</span><span className="value">{currentUser.department}</span></div>
                    <div className="info-item"><span className="label">Designation</span><span className="value">{currentUser.designation}</span></div>
                    <div className="info-item"><span className="label">Joining Date</span><span className="value">{formatDate(currentUser.joiningDate)}</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Private Info Tab */}
          {activeTab === 'private' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header"><h3><User size={16} /> Personal Information</h3></div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">Date of Birth</span>
                      {editing ? <input type="date" className="form-input" value={privateForm.dateOfBirth} onChange={e => setPrivateForm({...privateForm, dateOfBirth: e.target.value})} /> 
                               : <span className="value">{currentUser.dateOfBirth ? formatDate(currentUser.dateOfBirth) : '-'}</span>}
                    </div>
                    <div className="info-item">
                      <span className="label">Gender</span>
                      <span className="value">{currentUser.gender || '-'}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Marital Status</span>
                      {editing ? (
                        <select className="form-input" value={privateForm.maritalStatus} onChange={e => setPrivateForm({...privateForm, maritalStatus: e.target.value})}>
                          <option value="">Select</option>
                          <option value="Single">Single</option>
                          <option value="Married">Married</option>
                          <option value="Divorced">Divorced</option>
                          <option value="Widowed">Widowed</option>
                        </select>
                      ) : <span className="value">{currentUser.maritalStatus || '-'}</span>}
                    </div>
                    <div className="info-item">
                      <span className="label">Blood Group</span>
                      {editing ? <input type="text" className="form-input" value={privateForm.bloodGroup} onChange={e => setPrivateForm({...privateForm, bloodGroup: e.target.value})} />
                               : <span className="value">{currentUser.bloodGroup || '-'}</span>}
                    </div>
                    <div className="info-item">
                      <span className="label">Nationality</span>
                      {editing ? <input type="text" className="form-input" value={privateForm.nationality} onChange={e => setPrivateForm({...privateForm, nationality: e.target.value})} />
                               : <span className="value">{currentUser.nationality || 'Indian'}</span>}
                    </div>
                    <div className="info-item">
                      <span className="label">Personal Email</span>
                      {editing ? <input type="email" className="form-input" value={privateForm.personalEmail} onChange={e => setPrivateForm({...privateForm, personalEmail: e.target.value})} />
                               : <span className="value">{currentUser.personalEmail || '-'}</span>}
                    </div>
                    <div className="info-item">
                      <span className="label">Phone</span>
                      {editing ? <input type="tel" className="form-input" value={privateForm.phone} onChange={e => setPrivateForm({...privateForm, phone: e.target.value})} />
                               : <span className="value">{currentUser.phone}</span>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3>Bank Details</h3></div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item"><span className="label">Account Number</span><span className="value">{currentUser.bankDetails?.accountNumber || '••••••••1234'}</span></div>
                    <div className="info-item"><span className="label">Bank Name</span><span className="value">{currentUser.bankDetails?.bankName || '-'}</span></div>
                    <div className="info-item"><span className="label">IFSC Code</span><span className="value">{currentUser.bankDetails?.ifscCode || '-'}</span></div>
                    <div className="info-item"><span className="label">PAN Number</span><span className="value">{currentUser.bankDetails?.panNumber || '••••••••'}</span></div>
                    <div className="info-item"><span className="label">UAN Number</span><span className="value">{currentUser.bankDetails?.uanNumber || '-'}</span></div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3>Address</h3></div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item full-width">
                      <span className="label">Current Address</span>
                      <span className="value">
                        {currentUser.currentAddress 
                          ? `${currentUser.currentAddress.line1}, ${currentUser.currentAddress.city}, ${currentUser.currentAddress.state} - ${currentUser.currentAddress.postalCode}`
                          : 'Not provided'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Salary Info Tab (Admin/HR Only) */}
          {activeTab === 'salary' && canViewSalary && (
            <div className="tab-content">
              <div className="salary-summary-grid">
                <div className="salary-card gross">
                  <span className="salary-label">Monthly Wage</span>
                  <span className="salary-value">{formatCurrency(currentUser.grossSalary || 0)}</span>
                </div>
                <div className="salary-card yearly">
                  <span className="salary-label">Yearly Wage</span>
                  <span className="salary-value">{formatCurrency((currentUser.grossSalary || 0) * 12)}</span>
                </div>
                <div className="salary-card info">
                  <span className="salary-label">Working Days</span>
                  <span className="salary-value">5 days/week</span>
                </div>
              </div>

              <div className="salary-breakdown-grid">
                <div className="card">
                  <div className="card-header"><h3>Salary Components</h3></div>
                  <div className="card-body">
                    <table className="breakdown-table">
                      <thead><tr><th>Component</th><th>Amount</th><th>% of Wage</th></tr></thead>
                      <tbody>
                        {breakdown?.earnings.map((e, i) => (
                          <tr key={i}>
                            <td>{e.name}</td>
                            <td className="amount">{formatCurrency(e.amount)}</td>
                            <td className="percent">{((e.amount / (currentUser.grossSalary || 1)) * 100).toFixed(1)}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header"><h3>Deductions</h3></div>
                  <div className="card-body">
                    <table className="breakdown-table">
                      <thead><tr><th>Component</th><th>Amount</th><th></th></tr></thead>
                      <tbody>
                        {breakdown?.deductions.map((d, i) => (
                          <tr key={i}>
                            <td>{d.name}</td>
                            <td className="amount deduction">{formatCurrency(d.amount)}</td>
                            <td></td>
                          </tr>
                        ))}
                        <tr className="total-row">
                          <td><strong>Net Salary</strong></td>
                          <td className="amount"><strong>{formatCurrency(breakdown?.netSalary || 0)}</strong></td>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header"><h3><Lock size={16} /> Change Password</h3></div>
                <div className="card-body">
                  <form onSubmit={handlePasswordChange} className="security-form">
                    {securityError && <div className="alert alert-error">{securityError}</div>}
                    {securitySuccess && <div className="alert alert-success">{securitySuccess}</div>}
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input 
                        type="password" 
                        className="form-input" 
                        value={securityForm.currentPassword}
                        onChange={e => setSecurityForm({...securityForm, currentPassword: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input 
                        type="password" 
                        className="form-input" 
                        value={securityForm.newPassword}
                        onChange={e => setSecurityForm({...securityForm, newPassword: e.target.value})}
                        required
                        minLength={8}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <input 
                        type="password" 
                        className="form-input" 
                        value={securityForm.confirmPassword}
                        onChange={e => setSecurityForm({...securityForm, confirmPassword: e.target.value})}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">Update Password</button>
                  </form>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><h3>Login Information</h3></div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item"><span className="label">Login ID</span><span className="value">{currentUser.loginId}</span></div>
                    <div className="info-item"><span className="label">Email</span><span className="value">{currentUser.email}</span></div>
                    <div className="info-item"><span className="label">Last Login</span><span className="value">{currentUser.lastLogin ? formatDate(currentUser.lastLogin) : 'First login'}</span></div>
                    <div className="info-item"><span className="label">Account Created</span><span className="value">{formatDate(currentUser.createdAt)}</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .profile-page{display:flex;flex-direction:column;gap:var(--spacing-6)}
        .page-header{display:flex;justify-content:space-between;align-items:center}
        .page-header h1{font-size:var(--font-size-2xl)}
        .profile-layout{display:grid;grid-template-columns:280px 1fr;gap:var(--spacing-6)}
        
        .profile-card{text-align:center;padding:var(--spacing-6);position:sticky;top:var(--spacing-6)}
        .profile-avatar{width:100px;height:100px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-size:var(--font-size-3xl);font-weight:600;margin:0 auto var(--spacing-4)}
        .profile-card h2{font-size:var(--font-size-xl);margin-bottom:var(--spacing-1)}
        .profile-card .designation{color:var(--gray-600);margin-bottom:var(--spacing-1)}
        .profile-card .department{color:var(--gray-500);font-size:var(--font-size-sm);margin-bottom:var(--spacing-3)}
        .profile-meta{margin-top:var(--spacing-6);text-align:left;border-top:1px solid var(--gray-100);padding-top:var(--spacing-4)}
        .meta-item{display:flex;flex-direction:column;margin-bottom:var(--spacing-3)}
        .meta-item .label{font-size:var(--font-size-xs);color:var(--gray-500)}
        .meta-item .value{font-size:var(--font-size-sm);font-weight:500}
        
        .tabs-nav{display:flex;gap:var(--spacing-2);margin-bottom:var(--spacing-6);border-bottom:1px solid var(--gray-200);padding-bottom:var(--spacing-3)}
        .tab-btn{display:flex;align-items:center;gap:var(--spacing-2);padding:var(--spacing-2) var(--spacing-4);border:none;background:none;color:var(--gray-500);font-weight:500;cursor:pointer;border-radius:var(--radius-md);transition:all 0.2s}
        .tab-btn:hover{background:var(--gray-100);color:var(--gray-700)}
        .tab-btn.active{background:var(--primary-50);color:var(--primary-600)}
        
        .tab-content{display:flex;flex-direction:column;gap:var(--spacing-4)}
        .card-header h3{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-base)}
        .info-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-4)}
        .info-item{display:flex;flex-direction:column;gap:var(--spacing-1)}
        .info-item .label{font-size:var(--font-size-sm);color:var(--gray-500)}
        .info-item .value{font-weight:500}
        .info-item.full-width{grid-column:1/-1}
        
        .about-textarea{width:100%;resize:vertical}
        .about-text{color:var(--gray-600);line-height:1.6}
        .empty-text{color:var(--gray-400);font-style:italic}
        
        .tags-list{display:flex;flex-wrap:wrap;gap:var(--spacing-2);margin-bottom:var(--spacing-3)}
        .tag{display:inline-flex;align-items:center;gap:var(--spacing-1);padding:var(--spacing-1) var(--spacing-3);background:var(--primary-50);color:var(--primary-700);border-radius:var(--radius-full);font-size:var(--font-size-sm)}
        .tag-interest{background:var(--success-50);color:var(--success-700)}
        .tag-remove{background:none;border:none;cursor:pointer;padding:0;display:flex;color:inherit;opacity:0.7}
        .tag-remove:hover{opacity:1}
        .add-tag-row{display:flex;gap:var(--spacing-2);max-width:300px}
        .add-tag-row .form-input{flex:1}
        
        .salary-summary-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-4);margin-bottom:var(--spacing-6)}
        .salary-card{padding:var(--spacing-6);border-radius:var(--radius-lg);text-align:center}
        .salary-card.gross{background:linear-gradient(135deg,var(--primary-500),var(--primary-600));color:white}
        .salary-card.yearly{background:linear-gradient(135deg,var(--gray-700),var(--gray-800));color:white}
        .salary-card.info{background:var(--gray-100)}
        .salary-label{display:block;font-size:var(--font-size-sm);opacity:0.9;margin-bottom:var(--spacing-1)}
        .salary-value{display:block;font-size:var(--font-size-2xl);font-weight:700}
        
        .salary-breakdown-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-4)}
        .breakdown-table{width:100%;border-collapse:collapse}
        .breakdown-table th,.breakdown-table td{padding:var(--spacing-3);text-align:left;border-bottom:1px solid var(--gray-100)}
        .breakdown-table th{font-weight:500;color:var(--gray-500);font-size:var(--font-size-sm)}
        .breakdown-table .amount{text-align:right;font-weight:500}
        .breakdown-table .percent{text-align:right;color:var(--gray-500);font-size:var(--font-size-sm)}
        .breakdown-table .deduction{color:var(--error-600)}
        .breakdown-table .total-row{background:var(--gray-50)}
        .breakdown-table .total-row td{border-bottom:none}
        
        .security-form{max-width:400px}
        .security-form .form-group{margin-bottom:var(--spacing-4)}
        .alert{padding:var(--spacing-3);border-radius:var(--radius-md);margin-bottom:var(--spacing-4)}
        .alert-error{background:var(--error-50);color:var(--error-700);border:1px solid var(--error-200)}
        .alert-success{background:var(--success-50);color:var(--success-700);border:1px solid var(--success-200)}
        
        @media(max-width:1024px){.profile-layout{grid-template-columns:1fr}.profile-card{position:static}.salary-breakdown-grid,.salary-summary-grid{grid-template-columns:1fr}}
        @media(max-width:640px){.info-grid{grid-template-columns:1fr}.tabs-nav{flex-wrap:wrap}}
      `}</style>
    </div>
  );
}
