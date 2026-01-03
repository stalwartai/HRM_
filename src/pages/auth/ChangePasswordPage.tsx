import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle, XCircle, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { validatePassword } from '../../utils/authUtils';

export default function ChangePasswordPage() {
  const { currentUser, updatePassword, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validation = validatePassword(newPassword);
  const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.isValid) {
      setError('Password does not meet requirements');
      return;
    }
    if (!passwordsMatch) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    // Use the temporary password (shown on screen) as the current password
    updatePassword(currentUser?.password || '', newPassword);
    setLoading(false);

    const path = currentUser?.role === 'Admin' ? '/admin' : currentUser?.role === 'HR' ? '/hr' : '/employee';
    navigate(path);
  };

  if (!isAuthenticated || !currentUser?.isFirstLogin) {
    navigate('/signin');
    return null;
  }

  const Requirement = ({ met, text }: { met: boolean; text: string }) => (
    <div className={`requirement ${met ? 'met' : ''}`}>
      {met ? <CheckCircle size={14} /> : <XCircle size={14} />}
      <span>{text}</span>
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="lock-icon"><Lock size={28} /></div>
            <h1>Change Password</h1>
            <p>Create a new password to secure your account</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input type="text" className="form-input" value={currentUser?.password} disabled />
              <span className="form-helper">This is your temporary password</span>
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <div className="password-input-wrapper">
                <input type={showNew ? 'text' : 'password'} className="form-input" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                <button type="button" className="password-toggle" onClick={() => setShowNew(!showNew)}>
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              <div className="strength-bar">
                <div className={`strength-fill ${validation.strength}`} style={{ width: validation.strength === 'strong' ? '100%' : validation.strength === 'medium' ? '66%' : '33%' }}></div>
              </div>
              <span className="strength-label">{validation.strength.charAt(0).toUpperCase() + validation.strength.slice(1)} password</span>
            </div>

            <div className="requirements">
              <Requirement met={validation.hasMinLength} text="At least 8 characters" />
              <Requirement met={validation.hasUppercase} text="One uppercase letter" />
              <Requirement met={validation.hasLowercase} text="One lowercase letter" />
              <Requirement met={validation.hasNumber} text="One number" />
              <Requirement met={validation.hasSpecial} text="One special character" />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <div className="password-input-wrapper">
                <input type={showConfirm ? 'text' : 'password'} className="form-input" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                <button type="button" className="password-toggle" onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {confirmPassword && !passwordsMatch && <span className="form-error">Passwords do not match</span>}
              {passwordsMatch && <span className="form-helper" style={{color: 'var(--success-600)'}}>Passwords match!</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading || !validation.isValid || !passwordsMatch}>
              {loading ? <span className="spinner spinner-sm"></span> : 'Update Password'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--gray-50),var(--gray-100));padding:var(--spacing-4)}
        .auth-container{width:100%;max-width:420px}
        .auth-card{background:white;border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);padding:var(--spacing-8)}
        .auth-header{text-align:center;margin-bottom:var(--spacing-6)}
        .lock-icon{width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:var(--primary-50);color:var(--primary-600);border-radius:50%;margin:0 auto var(--spacing-4)}
        .auth-header h1{font-size:var(--font-size-xl);margin-bottom:var(--spacing-2)}
        .auth-header p{color:var(--gray-600);font-size:var(--font-size-sm)}
        .auth-error{padding:var(--spacing-3);background:var(--error-50);color:var(--error-700);border-radius:var(--radius-lg);margin-bottom:var(--spacing-4);font-size:var(--font-size-sm)}
        .auth-form .form-group{margin-bottom:var(--spacing-4)}
        .password-input-wrapper{position:relative}
        .password-toggle{position:absolute;right:var(--spacing-3);top:50%;transform:translateY(-50%);background:none;border:none;color:var(--gray-500);padding:var(--spacing-1)}
        .strength-bar{height:4px;background:var(--gray-200);border-radius:var(--radius-full);margin-top:var(--spacing-2);overflow:hidden}
        .strength-fill{height:100%;border-radius:var(--radius-full);transition:width 0.3s}
        .strength-fill.weak{background:var(--error-500);width:33%}
        .strength-fill.medium{background:var(--warning-500);width:66%}
        .strength-fill.strong{background:var(--success-500);width:100%}
        .strength-label{font-size:var(--font-size-xs);color:var(--gray-500);margin-top:var(--spacing-1);display:block}
        .requirements{display:grid;grid-template-columns:1fr 1fr;gap:var(--spacing-2);margin-bottom:var(--spacing-4);padding:var(--spacing-3);background:var(--gray-50);border-radius:var(--radius-lg)}
        .requirement{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-xs);color:var(--gray-500)}
        .requirement.met{color:var(--success-600)}
        .requirement svg{flex-shrink:0}
      `}</style>
    </div>
  );
}
