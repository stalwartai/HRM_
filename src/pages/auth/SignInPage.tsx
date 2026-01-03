import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function SignInPage() {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, redirect to appropriate dashboard
  useEffect(() => {
    if (isAuthenticated && currentUser && !currentUser.isFirstLogin) {
      const path = currentUser.role === 'Admin' ? '/admin' : 
                   currentUser.role === 'HR' ? '/hr' : '/employee';
      navigate(path, { replace: true });
    }
  }, [isAuthenticated, currentUser, navigate]);

  // Quick fill demo credentials
  const fillDemo = (email: string, pass: string) => {
    setLoginId(email);
    setPassword(pass);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(loginId, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Login failed');
      return;
    }

    if (result.requiresPasswordChange) {
      navigate('/change-password');
    }
    // NOTE: Navigation for successful login is handled by the useEffect above
    // The login() function sets currentUser, which triggers the useEffect
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">⚡ DayFlow</Link>
            <h1>Welcome back</h1>
            <p>Sign in to your account to continue</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Login ID or Email</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your Login ID or Email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
              {loading ? <span className="spinner spinner-sm"></span> : <><LogIn size={18} /> Sign In</>}
            </button>
          </form>

          <div className="demo-section">
            <p><strong>Quick Login (Demo):</strong></p>
            <div className="demo-buttons">
              <button type="button" className="demo-btn admin" onClick={() => fillDemo('admin@dayflow.com', 'Admin@123')}>
                Admin
              </button>
              <button type="button" className="demo-btn hr" onClick={() => fillDemo('sneha.patel@dayflow.com', 'Hr@12345')}>
                HR
              </button>
              <button type="button" className="demo-btn emp" onClick={() => fillDemo('vikas.sharma@dayflow.com', 'Emp@12345')}>
                Employee
              </button>
            </div>
          </div>

          <p className="auth-footer">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>

      <style>{`
        .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--gray-50),var(--gray-100));padding:var(--spacing-4)}
        .auth-container{width:100%;max-width:420px}
        .auth-card{background:white;border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);padding:var(--spacing-8)}
        .auth-header{text-align:center;margin-bottom:var(--spacing-6)}
        .auth-logo{display:inline-block;font-size:var(--font-size-xl);font-weight:700;color:var(--primary-600);margin-bottom:var(--spacing-4)}
        .auth-header h1{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-2)}
        .auth-header p{color:var(--gray-600);font-size:var(--font-size-sm)}
        .auth-error{padding:var(--spacing-3);background:var(--error-50);color:var(--error-700);border-radius:var(--radius-lg);margin-bottom:var(--spacing-4);font-size:var(--font-size-sm)}
        .auth-form .form-group{margin-bottom:var(--spacing-4)}
        .password-input-wrapper{position:relative}
        .password-toggle{position:absolute;right:var(--spacing-3);top:50%;transform:translateY(-50%);background:none;border:none;color:var(--gray-500);padding:var(--spacing-1);cursor:pointer}
        .auth-footer{text-align:center;margin-top:var(--spacing-6);font-size:var(--font-size-sm);color:var(--gray-600)}
        .auth-footer a{color:var(--primary-600);font-weight:500}
        .demo-section{margin-top:var(--spacing-6);padding:var(--spacing-4);background:var(--gray-50);border-radius:var(--radius-lg);text-align:center}
        .demo-section p{margin-bottom:var(--spacing-3);font-size:var(--font-size-sm)}
        .demo-buttons{display:flex;gap:var(--spacing-2);justify-content:center}
        .demo-btn{padding:var(--spacing-2) var(--spacing-4);border:none;border-radius:var(--radius-md);font-size:var(--font-size-sm);font-weight:500;cursor:pointer;transition:all 0.2s}
        .demo-btn.admin{background:var(--error-100);color:var(--error-700)}
        .demo-btn.admin:hover{background:var(--error-200)}
        .demo-btn.hr{background:var(--info-100);color:var(--info-700)}
        .demo-btn.hr:hover{background:var(--info-200)}
        .demo-btn.emp{background:var(--success-100);color:var(--success-700)}
        .demo-btn.emp:hover{background:var(--success-200)}
      `}</style>
    </div>
  );
}
