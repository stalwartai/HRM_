import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ServicesPage from './pages/public/ServicesPage';
import CareersPage from './pages/public/CareersPage';
import ContactPage from './pages/public/ContactPage';

// Auth Pages
import SignInPage from './pages/auth/SignInPage';
import SignUpPage from './pages/auth/SignUpPage';
import ChangePasswordPage from './pages/auth/ChangePasswordPage';

// Dashboard Pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import MyProfilePage from './pages/employee/MyProfilePage';
import AttendancePage from './pages/employee/AttendancePage';
import TimeOffPage from './pages/employee/TimeOffPage';
import SalaryPage from './pages/employee/SalaryPage';

import HRDashboard from './pages/hr/HRDashboard';
import EmployeesPage from './pages/hr/EmployeesPage';
import EmployeeDetailPage from './pages/hr/EmployeeDetailPage';
import AttendanceManagementPage from './pages/hr/AttendanceManagementPage';
import TimeOffManagementPage from './pages/hr/TimeOffManagementPage';
import PayrollPage from './pages/hr/PayrollPage';

import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import CompanySettingsPage from './pages/admin/CompanySettingsPage';
import SalaryConfigPage from './pages/admin/SalaryConfigPage';
import PayrollApprovalsPage from './pages/admin/PayrollApprovalsPage';
import SystemLogsPage from './pages/admin/SystemLogsPage';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';

import './index.css';

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { isAuthenticated, currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner spinner-lg"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  if (currentUser?.isFirstLogin) {
    return <Navigate to="/change-password" replace />;
  }

  if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
    // Redirect to appropriate dashboard
    const dashboardPath = currentUser.role === 'Admin' ? '/admin' : 
                          currentUser.role === 'HR' ? '/hr' : '/employee';
    return <Navigate to={dashboardPath} replace />;
  }

  return <>{children}</>;
}

// Auth Route - redirects authenticated users to their dashboard
function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner spinner-lg"></div>
      </div>
    );
  }

  if (isAuthenticated && currentUser) {
    if (currentUser.isFirstLogin) {
      return <Navigate to="/change-password" replace />;
    }
    const dashboardPath = currentUser.role === 'Admin' ? '/admin' : 
                          currentUser.role === 'HR' ? '/hr' : '/employee';
    return <Navigate to={dashboardPath} replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/signin" element={<AuthRoute><SignInPage /></AuthRoute>} />
      <Route path="/signup" element={<AuthRoute><SignUpPage /></AuthRoute>} />
      <Route path="/change-password" element={<ChangePasswordPage />} />

      {/* Employee Dashboard Routes */}
      <Route path="/employee" element={
        <ProtectedRoute allowedRoles={['Employee', 'HR', 'Admin']}>
          <DashboardLayout role="Employee" />
        </ProtectedRoute>
      }>
        <Route index element={<EmployeeDashboard />} />
        <Route path="profile" element={<MyProfilePage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="time-off" element={<TimeOffPage />} />
        <Route path="salary" element={<SalaryPage />} />
      </Route>

      {/* HR Dashboard Routes */}
      <Route path="/hr" element={
        <ProtectedRoute allowedRoles={['HR', 'Admin']}>
          <DashboardLayout role="HR" />
        </ProtectedRoute>
      }>
        <Route index element={<HRDashboard />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="employees/:id" element={<EmployeeDetailPage />} />
        <Route path="attendance" element={<AttendanceManagementPage />} />
        <Route path="time-off" element={<TimeOffManagementPage />} />
        <Route path="payroll" element={<PayrollPage />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['Admin']}>
          <DashboardLayout role="Admin" />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<UserManagementPage />} />
        <Route path="company-settings" element={<CompanySettingsPage />} />
        <Route path="salary-config" element={<SalaryConfigPage />} />
        <Route path="payroll-approvals" element={<PayrollApprovalsPage />} />
        <Route path="system-logs" element={<SystemLogsPage />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
