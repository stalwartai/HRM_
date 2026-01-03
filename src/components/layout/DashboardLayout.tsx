import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Home, User, Clock, Calendar, DollarSign, Users, FileText, Settings, Shield, LogOut, Menu, X, Bell, ChevronDown } from 'lucide-react';
import { getInitials, stringToColor } from '../../utils/authUtils';

interface Props { role: 'Employee' | 'HR' | 'Admin'; }

export default function DashboardLayout({ role }: Props) {
  const { currentUser, logout } = useAuth();
  const { getUnreadNotifications } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = currentUser ? getUnreadNotifications(currentUser.id).length : 0;

  const navItems = {
    Employee: [
      { path: '/employee', label: 'Dashboard', icon: Home },
      { path: '/employee/profile', label: 'My Profile', icon: User },
      { path: '/employee/attendance', label: 'Attendance', icon: Clock },
      { path: '/employee/time-off', label: 'Time Off', icon: Calendar },
      { path: '/employee/salary', label: 'Salary', icon: DollarSign },
    ],
    HR: [
      { path: '/hr', label: 'Dashboard', icon: Home },
      { path: '/hr/employees', label: 'Employees', icon: Users },
      { path: '/hr/attendance', label: 'Attendance', icon: Clock },
      { path: '/hr/time-off', label: 'Time Off', icon: Calendar },
      { path: '/hr/payroll', label: 'Payroll', icon: DollarSign },
    ],
    Admin: [
      { path: '/admin', label: 'Dashboard', icon: Home },
      { path: '/admin/users', label: 'User Management', icon: Users },
      { path: '/admin/company-settings', label: 'Company Settings', icon: Settings },
      { path: '/admin/salary-config', label: 'Salary Config', icon: DollarSign },
      { path: '/admin/payroll-approvals', label: 'Payroll Approvals', icon: FileText },
      { path: '/admin/system-logs', label: 'System Logs', icon: Shield },
    ],
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          <Link to="/" className="logo">{sidebarOpen ? '⚡ DayFlow' : '⚡'}</Link>
          <span className="role-badge">{role}</span>
        </div>
        <nav className="sidebar-nav">
          {navItems[role].map(item => (
            <Link key={item.path} to={item.path} className={`nav-item ${isActive(item.path) ? 'active' : ''}`}>
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-wrapper">
        {/* Header */}
        <header className="dashboard-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="header-right">
            <button className="notification-btn">
              <Bell size={20} />
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            <div className="profile-dropdown">
              <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
                <div className="profile-avatar" style={{ background: stringToColor(currentUser?.firstName || '') }}>
                  {getInitials(currentUser?.firstName || '', currentUser?.lastName || '')}
                </div>
                <div className="profile-info">
                  <span className="profile-name">{currentUser?.firstName} {currentUser?.lastName}</span>
                  <span className="profile-role">{currentUser?.designation}</span>
                </div>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="dropdown-menu">
                  <Link to="/employee/profile" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                    <User size={16} /> My Profile
                  </Link>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          <Outlet />
        </main>
      </div>

      <style>{`
        .dashboard-layout{display:flex;min-height:100vh;background:var(--gray-50)}
        .sidebar{width:260px;background:var(--gray-900);display:flex;flex-direction:column;transition:width 0.3s}
        .sidebar.collapsed{width:70px}
        .sidebar-header{padding:var(--spacing-4);border-bottom:1px solid var(--gray-800);display:flex;flex-direction:column;gap:var(--spacing-2)}
        .sidebar .logo{font-size:var(--font-size-lg);font-weight:700;color:white}
        .role-badge{padding:var(--spacing-1) var(--spacing-2);background:var(--primary-600);color:white;border-radius:var(--radius-md);font-size:var(--font-size-xs);font-weight:500;text-align:center}
        .sidebar.collapsed .role-badge{display:none}
        .sidebar-nav{flex:1;padding:var(--spacing-4) var(--spacing-2);display:flex;flex-direction:column;gap:var(--spacing-1)}
        .nav-item{display:flex;align-items:center;gap:var(--spacing-3);padding:var(--spacing-3);border-radius:var(--radius-lg);color:var(--gray-400);transition:all var(--transition-fast);border:none;background:none;width:100%;cursor:pointer;text-decoration:none;font-size:var(--font-size-sm)}
        .nav-item:hover{background:var(--gray-800);color:white}
        .nav-item.active{background:var(--primary-600);color:white}
        .sidebar.collapsed .nav-item{justify-content:center;padding:var(--spacing-3)}
        .sidebar.collapsed .nav-item span{display:none}
        .sidebar-footer{padding:var(--spacing-4) var(--spacing-2);border-top:1px solid var(--gray-800)}
        .nav-item.logout:hover{background:var(--error-600)}
        .main-wrapper{flex:1;display:flex;flex-direction:column;overflow:hidden}
        .dashboard-header{height:64px;background:white;border-bottom:1px solid var(--gray-200);display:flex;align-items:center;justify-content:space-between;padding:0 var(--spacing-6)}
        .menu-toggle{background:none;border:none;padding:var(--spacing-2);border-radius:var(--radius-md);color:var(--gray-600);cursor:pointer}
        .menu-toggle:hover{background:var(--gray-100)}
        .header-right{display:flex;align-items:center;gap:var(--spacing-4)}
        .notification-btn{position:relative;background:none;border:none;padding:var(--spacing-2);border-radius:var(--radius-md);color:var(--gray-600);cursor:pointer}
        .notification-btn:hover{background:var(--gray-100)}
        .notification-badge{position:absolute;top:0;right:0;width:18px;height:18px;display:flex;align-items:center;justify-content:center;background:var(--error-500);color:white;font-size:10px;font-weight:600;border-radius:50%}
        .profile-dropdown{position:relative}
        .profile-btn{display:flex;align-items:center;gap:var(--spacing-3);background:none;border:none;padding:var(--spacing-2);border-radius:var(--radius-lg);cursor:pointer}
        .profile-btn:hover{background:var(--gray-100)}
        .profile-avatar{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:white;font-weight:600;font-size:var(--font-size-sm)}
        .profile-info{text-align:left}
        .profile-name{display:block;font-weight:500;font-size:var(--font-size-sm);color:var(--gray-900)}
        .profile-role{font-size:var(--font-size-xs);color:var(--gray-500)}
        .page-content{flex:1;padding:var(--spacing-6);overflow-y:auto}
        @media(max-width:768px){.sidebar{position:fixed;z-index:100;height:100vh}.sidebar.collapsed{width:0;overflow:hidden}.profile-info{display:none}}
      `}</style>
    </div>
  );
}
