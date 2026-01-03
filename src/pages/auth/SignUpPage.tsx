import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Copy, Check } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { validateEmail, validatePhone } from '../../utils/authUtils';

export default function SignUpPage() {
  const [form, setForm] = useState({ companyName: 'DayFlow Technologies', firstName: '', lastName: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ loginId: string; tempPassword: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const { addUser } = useData();

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!validateEmail(form.email)) errs.email = 'Valid email is required';
    if (!validatePhone(form.phone)) errs.phone = 'Valid phone number is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    
    await new Promise(r => setTimeout(r, 1000));
    
    const res = addUser({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      companyName: form.companyName,
      role: 'Employee',
      status: 'Active',
      department: 'Unassigned',
      designation: 'New Employee',
      employeeType: 'FullTime',
      workLocation: 'Mumbai HQ',
      joiningDate: new Date().toISOString().split('T')[0],
      createdBy: 'self-registration',
    }, 'self-registration');

    setLoading(false);
    setResult(res);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  if (result) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-card success-card">
            <div className="success-icon">✓</div>
            <h1>Registration Successful!</h1>
            <p>Your account has been created. Please save your credentials below.</p>
            
            <div className="credentials-box">
              <div className="credential-item">
                <span className="label">Login ID</span>
                <div className="value-row">
                  <code>{result.loginId}</code>
                  <button onClick={() => copyToClipboard(result.loginId, 'loginId')}>
                    {copied === 'loginId' ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              <div className="credential-item">
                <span className="label">Temporary Password</span>
                <div className="value-row">
                  <code>{result.tempPassword}</code>
                  <button onClick={() => copyToClipboard(result.tempPassword, 'password')}>
                    {copied === 'password' ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="notice">
              <strong>Important:</strong> You must change your password on first login.
            </div>

            <Link to="/signin" className="btn btn-primary btn-lg w-full">Proceed to Sign In</Link>
          </div>
        </div>
        <style>{`
          .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--gray-50),var(--gray-100));padding:var(--spacing-4)}
          .auth-container{width:100%;max-width:450px}
          .auth-card{background:white;border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);padding:var(--spacing-8)}
          .success-card{text-align:center}
          .success-icon{width:64px;height:64px;display:flex;align-items:center;justify-content:center;background:var(--success-100);color:var(--success-600);font-size:var(--font-size-2xl);border-radius:50%;margin:0 auto var(--spacing-4)}
          .success-card h1{font-size:var(--font-size-xl);margin-bottom:var(--spacing-2)}
          .success-card > p{color:var(--gray-600);font-size:var(--font-size-sm);margin-bottom:var(--spacing-6)}
          .credentials-box{background:var(--gray-50);border-radius:var(--radius-lg);padding:var(--spacing-4);margin-bottom:var(--spacing-4);text-align:left}
          .credential-item{margin-bottom:var(--spacing-3)}
          .credential-item:last-child{margin-bottom:0}
          .credential-item .label{display:block;font-size:var(--font-size-xs);color:var(--gray-500);margin-bottom:var(--spacing-1)}
          .value-row{display:flex;align-items:center;justify-content:space-between}
          .value-row code{font-size:var(--font-size-base);font-weight:600;color:var(--gray-900)}
          .value-row button{background:none;border:none;color:var(--gray-500);cursor:pointer;padding:var(--spacing-1)}
          .notice{padding:var(--spacing-3);background:var(--warning-50);color:var(--warning-700);border-radius:var(--radius-lg);font-size:var(--font-size-sm);margin-bottom:var(--spacing-6)}
        `}</style>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">⚡ DayFlow</Link>
            <h1>Create Account</h1>
            <p>Sign up to get started with DayFlow</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" className={`form-input ${errors.firstName ? 'error' : ''}`} value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                {errors.firstName && <span className="form-error">{errors.firstName}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" className={`form-input ${errors.lastName ? 'error' : ''}`} value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                {errors.lastName && <span className="form-error">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className={`form-input ${errors.email ? 'error' : ''}`} value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="tel" className={`form-input ${errors.phone ? 'error' : ''}`} placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Company</label>
              <input type="text" className="form-input" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} />
            </div>

            <label className="checkbox-label" style={{marginBottom: 'var(--spacing-4)'}}>
              <input type="checkbox" required /> I agree to the Terms of Service and Privacy Policy
            </label>

            <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
              {loading ? <span className="spinner spinner-sm"></span> : <><UserPlus size={18} /> Create Account</>}
            </button>
          </form>

          <p className="auth-footer">Already have an account? <Link to="/signin">Sign in</Link></p>
        </div>
      </div>

      <style>{`
        .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--gray-50),var(--gray-100));padding:var(--spacing-4)}
        .auth-container{width:100%;max-width:450px}
        .auth-card{background:white;border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);padding:var(--spacing-8)}
        .auth-header{text-align:center;margin-bottom:var(--spacing-6)}
        .auth-logo{display:inline-block;font-size:var(--font-size-xl);font-weight:700;color:var(--primary-600);margin-bottom:var(--spacing-4)}
        .auth-header h1{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-2)}
        .auth-header p{color:var(--gray-600);font-size:var(--font-size-sm)}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-4)}
        .auth-form .form-group{margin-bottom:var(--spacing-4)}
        .checkbox-label{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-sm);color:var(--gray-600)}
        .auth-footer{text-align:center;margin-top:var(--spacing-6);font-size:var(--font-size-sm);color:var(--gray-600)}
        .auth-footer a{color:var(--primary-600);font-weight:500}
      `}</style>
    </div>
  );
}
