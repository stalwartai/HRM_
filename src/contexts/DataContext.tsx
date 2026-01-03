import { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from 'react';
import type { 
  User, 
  Attendance, 
  LeaveRequest, 
  SalaryStructure, 
  Payroll,
  Department,
  Holiday,
  CompanySettings,
  SystemLog,
  Notification 
} from '../types';
import { seedData } from '../data/seedData';
import { generateId, generateLoginId, generateTempPassword, generateRequestId } from '../utils/authUtils';

interface DataContextType {
  // Data
  users: User[];
  attendances: Attendance[];
  leaveRequests: LeaveRequest[];
  salaryStructures: SalaryStructure[];
  payrolls: Payroll[];
  departments: Department[];
  holidays: Holiday[];
  companySettings: CompanySettings;
  systemLogs: SystemLog[];
  notifications: Notification[];
  
  // User actions
  addUser: (user: Omit<User, 'id' | 'loginId' | 'password' | 'isFirstLogin' | 'createdAt' | 'leaveBalances'>, createdBy: string) => { loginId: string; tempPassword: string };
  updateUser: (userId: string, updates: Partial<User>) => void;
  deleteUser: (userId: string) => void;
  getUserById: (userId: string) => User | undefined;
  getUsersByRole: (role: User['role']) => User[];
  getUsersByDepartment: (department: string) => User[];
  
  // Attendance actions
  checkIn: (userId: string) => void;
  checkOut: (userId: string) => void;
  updateAttendance: (attendanceId: string, updates: Partial<Attendance>) => void;
  getAttendanceByUser: (userId: string, month?: number, year?: number) => Attendance[];
  getAttendanceByDate: (date: string) => Attendance[];
  getTodayAttendance: (userId: string) => Attendance | undefined;
  
  // Leave actions
  applyLeave: (request: Omit<LeaveRequest, 'id' | 'requestId' | 'status' | 'appliedOn'>) => void;
  approveLeave: (requestId: string, approverId: string, comments?: string) => void;
  rejectLeave: (requestId: string, approverId: string, comments: string) => void;
  cancelLeave: (requestId: string) => void;
  getLeaveRequestsByUser: (userId: string) => LeaveRequest[];
  getPendingLeaveRequests: () => LeaveRequest[];
  
  // Salary actions
  addSalaryStructure: (structure: Omit<SalaryStructure, 'id' | 'createdAt'>) => void;
  updateSalaryStructure: (structureId: string, updates: Partial<SalaryStructure>) => void;
  
  // Department actions
  addDepartment: (dept: Omit<Department, 'id'>) => void;
  updateDepartment: (deptId: string, updates: Partial<Department>) => void;
  
  // Holiday actions
  addHoliday: (holiday: Omit<Holiday, 'id'>) => void;
  updateHoliday: (holidayId: string, updates: Partial<Holiday>) => void;
  deleteHoliday: (holidayId: string) => void;
  
  // Settings
  updateCompanySettings: (updates: Partial<CompanySettings>) => void;
  
  // Notifications
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (notificationId: string) => void;
  getUnreadNotifications: (userId: string) => Notification[];
  
  // System logs
  addSystemLog: (log: Omit<SystemLog, 'id' | 'timestamp'>) => void;
  
  // Stats
  getEmployeeCount: () => number;
  getPresentTodayCount: () => number;
  getAbsentTodayCount: () => number;
  getOnLeaveTodayCount: () => number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Storage keys
const STORAGE_KEYS = {
  users: 'hrms_users',
  attendances: 'hrms_attendances',
  leaveRequests: 'hrms_leave_requests',
  salaryStructures: 'hrms_salary_structures',
  payrolls: 'hrms_payrolls',
  departments: 'hrms_departments',
  holidays: 'hrms_holidays',
  companySettings: 'hrms_company_settings',
  systemLogs: 'hrms_system_logs',
  notifications: 'hrms_notifications',
};

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Only use stored value if it's not empty (for arrays)
      if (Array.isArray(parsed) && parsed.length === 0 && Array.isArray(defaultValue) && defaultValue.length > 0) {
        return defaultValue;
      }
      return parsed;
    }
    return defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function DataProvider({ children }: { children: ReactNode }) {
  // Initialize directly with seed data, then load from storage in useEffect
  const [users, setUsers] = useState<User[]>(() => loadFromStorage(STORAGE_KEYS.users, seedData.users));
  const [attendances, setAttendances] = useState<Attendance[]>(() => loadFromStorage(STORAGE_KEYS.attendances, seedData.attendances));
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => loadFromStorage(STORAGE_KEYS.leaveRequests, seedData.leaveRequests));
  const [salaryStructures, setSalaryStructures] = useState<SalaryStructure[]>(() => loadFromStorage(STORAGE_KEYS.salaryStructures, seedData.salaryStructures));
  const [payrolls, setPayrolls] = useState<Payroll[]>(() => loadFromStorage(STORAGE_KEYS.payrolls, seedData.payrolls));
  const [departments, setDepartments] = useState<Department[]>(() => loadFromStorage(STORAGE_KEYS.departments, seedData.departments));
  const [holidays, setHolidays] = useState<Holiday[]>(() => loadFromStorage(STORAGE_KEYS.holidays, seedData.holidays));
  const [companySettings, setCompanySettings] = useState<CompanySettings>(() => loadFromStorage(STORAGE_KEYS.companySettings, seedData.companySettings));
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(() => loadFromStorage(STORAGE_KEYS.systemLogs, seedData.systemLogs));
  const [notifications, setNotifications] = useState<Notification[]>(() => loadFromStorage(STORAGE_KEYS.notifications, seedData.notifications));
  const [isInitialized, setIsInitialized] = useState(false);

  // Mark as initialized after first render
  useEffect(() => {
    setIsInitialized(true);
  }, []);

  // Persist data changes to storage (only after initialization)
  useEffect(() => { if (isInitialized && users.length > 0) saveToStorage(STORAGE_KEYS.users, users); }, [users, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.attendances, attendances); }, [attendances, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.leaveRequests, leaveRequests); }, [leaveRequests, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.salaryStructures, salaryStructures); }, [salaryStructures, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.payrolls, payrolls); }, [payrolls, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.departments, departments); }, [departments, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.holidays, holidays); }, [holidays, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.companySettings, companySettings); }, [companySettings, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.systemLogs, systemLogs); }, [systemLogs, isInitialized]);
  useEffect(() => { if (isInitialized) saveToStorage(STORAGE_KEYS.notifications, notifications); }, [notifications, isInitialized]);

  // User actions
  const addUser = useCallback((userData: Omit<User, 'id' | 'loginId' | 'password' | 'isFirstLogin' | 'createdAt' | 'leaveBalances'>, createdBy: string) => {
    const year = new Date().getFullYear();
    const existingUsersThisYear = users.filter(u => u.loginId.includes(year.toString()));
    const serialNumber = existingUsersThisYear.length + 1;
    
    const loginId = generateLoginId(
      userData.companyName || companySettings.name,
      userData.firstName,
      userData.lastName,
      year,
      serialNumber
    );
    const tempPassword = generateTempPassword();

    const newUser: User = {
      ...userData,
      id: generateId(),
      loginId,
      password: tempPassword,
      isFirstLogin: true,
      createdAt: new Date().toISOString(),
      createdBy,
      leaveBalances: {
        paid: { total: 12, used: 0 },
        sick: { total: 12, used: 0 },
        unpaid: { used: 0 },
        compensatory: { available: 0 },
      },
    };

    setUsers(prev => [...prev, newUser]);
    return { loginId, tempPassword };
  }, [users, companySettings.name]);

  const updateUser = useCallback((userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u));
  }, []);

  const deleteUser = useCallback((userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  }, []);

  const getUserById = useCallback((userId: string) => {
    return users.find(u => u.id === userId);
  }, [users]);

  const getUsersByRole = useCallback((role: User['role']) => {
    return users.filter(u => u.role === role);
  }, [users]);

  const getUsersByDepartment = useCallback((department: string) => {
    return users.filter(u => u.department === department);
  }, [users]);

  // Attendance actions
  const checkIn = useCallback((userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 15);
    
    const newAttendance: Attendance = {
      id: generateId(),
      date: today,
      userId,
      checkIn: timeStr,
      status: isLate ? 'Late' : 'Present',
    };

    setAttendances(prev => {
      const filtered = prev.filter(a => !(a.userId === userId && a.date === today));
      return [...filtered, newAttendance];
    });
  }, []);

  const checkOut = useCallback((userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    setAttendances(prev => prev.map(a => {
      if (a.userId === userId && a.date === today) {
        const checkInTime = a.checkIn ? new Date(`${today}T${a.checkIn}`) : now;
        const workingHours = (now.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
        return { ...a, checkOut: timeStr, workingHours: Math.round(workingHours * 100) / 100 };
      }
      return a;
    }));
  }, []);

  const updateAttendance = useCallback((attendanceId: string, updates: Partial<Attendance>) => {
    setAttendances(prev => prev.map(a => a.id === attendanceId ? { ...a, ...updates } : a));
  }, []);

  const getAttendanceByUser = useCallback((userId: string, month?: number, year?: number) => {
    return attendances.filter(a => {
      if (a.userId !== userId) return false;
      if (month !== undefined && year !== undefined) {
        const date = new Date(a.date);
        return date.getMonth() + 1 === month && date.getFullYear() === year;
      }
      return true;
    });
  }, [attendances]);

  const getAttendanceByDate = useCallback((date: string) => {
    return attendances.filter(a => a.date === date);
  }, [attendances]);

  const getTodayAttendance = useCallback((userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return attendances.find(a => a.userId === userId && a.date === today);
  }, [attendances]);

  // Leave actions
  const applyLeave = useCallback((request: Omit<LeaveRequest, 'id' | 'requestId' | 'status' | 'appliedOn'>) => {
    const year = new Date().getFullYear();
    const existingRequestsThisYear = leaveRequests.filter(lr => lr.requestId.includes(year.toString()));
    const sequence = existingRequestsThisYear.length + 1;

    const newRequest: LeaveRequest = {
      ...request,
      id: generateId(),
      requestId: generateRequestId('LR', year, sequence),
      status: 'Pending',
      appliedOn: new Date().toISOString(),
    };

    setLeaveRequests(prev => [...prev, newRequest]);
  }, [leaveRequests]);

  const approveLeave = useCallback((requestId: string, approverId: string, comments?: string) => {
    setLeaveRequests(prev => prev.map(lr => {
      if (lr.id === requestId) {
        return {
          ...lr,
          status: 'Approved',
          approvedBy: approverId,
          approvedOn: new Date().toISOString(),
          approverComments: comments,
        };
      }
      return lr;
    }));

    // Update leave balance
    const request = leaveRequests.find(lr => lr.id === requestId);
    if (request) {
      setUsers(prev => prev.map(u => {
        if (u.id === request.userId) {
          const newBalances = { ...u.leaveBalances };
          if (request.leaveType === 'Paid') {
            newBalances.paid.used += request.totalDays;
          } else if (request.leaveType === 'Sick') {
            newBalances.sick.used += request.totalDays;
          } else if (request.leaveType === 'Unpaid') {
            newBalances.unpaid.used += request.totalDays;
          } else if (request.leaveType === 'Compensatory') {
            newBalances.compensatory.available -= request.totalDays;
          }
          return { ...u, leaveBalances: newBalances };
        }
        return u;
      }));
    }
  }, [leaveRequests]);

  const rejectLeave = useCallback((requestId: string, approverId: string, comments: string) => {
    setLeaveRequests(prev => prev.map(lr => {
      if (lr.id === requestId) {
        return {
          ...lr,
          status: 'Rejected',
          approvedBy: approverId,
          approvedOn: new Date().toISOString(),
          approverComments: comments,
        };
      }
      return lr;
    }));
  }, []);

  const cancelLeave = useCallback((requestId: string) => {
    setLeaveRequests(prev => prev.map(lr => 
      lr.id === requestId ? { ...lr, status: 'Cancelled' } : lr
    ));
  }, []);

  const getLeaveRequestsByUser = useCallback((userId: string) => {
    return leaveRequests.filter(lr => lr.userId === userId);
  }, [leaveRequests]);

  const getPendingLeaveRequests = useCallback(() => {
    return leaveRequests.filter(lr => lr.status === 'Pending');
  }, [leaveRequests]);

  // Salary structure actions
  const addSalaryStructure = useCallback((structure: Omit<SalaryStructure, 'id' | 'createdAt'>) => {
    const newStructure: SalaryStructure = {
      ...structure,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setSalaryStructures(prev => [...prev, newStructure]);
  }, []);

  const updateSalaryStructure = useCallback((structureId: string, updates: Partial<SalaryStructure>) => {
    setSalaryStructures(prev => prev.map(s => s.id === structureId ? { ...s, ...updates } : s));
  }, []);

  // Department actions
  const addDepartment = useCallback((dept: Omit<Department, 'id'>) => {
    const newDept: Department = { ...dept, id: generateId() };
    setDepartments(prev => [...prev, newDept]);
  }, []);

  const updateDepartment = useCallback((deptId: string, updates: Partial<Department>) => {
    setDepartments(prev => prev.map(d => d.id === deptId ? { ...d, ...updates } : d));
  }, []);

  // Holiday actions
  const addHoliday = useCallback((holiday: Omit<Holiday, 'id'>) => {
    const newHoliday: Holiday = { ...holiday, id: generateId() };
    setHolidays(prev => [...prev, newHoliday]);
  }, []);

  const updateHoliday = useCallback((holidayId: string, updates: Partial<Holiday>) => {
    setHolidays(prev => prev.map(h => h.id === holidayId ? { ...h, ...updates } : h));
  }, []);

  const deleteHoliday = useCallback((holidayId: string) => {
    setHolidays(prev => prev.filter(h => h.id !== holidayId));
  }, []);

  // Company settings
  const updateCompanySettings = useCallback((updates: Partial<CompanySettings>) => {
    setCompanySettings(prev => ({ ...prev, ...updates }));
  }, []);

  // Notifications
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n));
  }, []);

  const getUnreadNotifications = useCallback((userId: string) => {
    return notifications.filter(n => n.userId === userId && !n.isRead);
  }, [notifications]);

  // System logs
  const addSystemLog = useCallback((log: Omit<SystemLog, 'id' | 'timestamp'>) => {
    const newLog: SystemLog = {
      ...log,
      id: generateId(),
      timestamp: new Date().toISOString(),
    };
    setSystemLogs(prev => [...prev, newLog]);
  }, []);

  // Stats
  const getEmployeeCount = useCallback(() => {
    return users.filter(u => u.role === 'Employee' && u.status === 'Active').length;
  }, [users]);

  const getPresentTodayCount = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return attendances.filter(a => a.date === today && (a.status === 'Present' || a.status === 'Late')).length;
  }, [attendances]);

  const getAbsentTodayCount = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const checkedIn = attendances.filter(a => a.date === today && a.checkIn).map(a => a.userId);
    const onLeave = leaveRequests.filter(lr => lr.status === 'Approved' && lr.startDate <= today && lr.endDate >= today).map(lr => lr.userId);
    const activeEmployees = users.filter(u => (u.role === 'Employee' || u.role === 'HR') && u.status === 'Active');
    return activeEmployees.filter(u => !checkedIn.includes(u.id) && !onLeave.includes(u.id)).length;
  }, [attendances, leaveRequests, users]);

  const getOnLeaveTodayCount = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return leaveRequests.filter(lr => lr.status === 'Approved' && lr.startDate <= today && lr.endDate >= today).length;
  }, [leaveRequests]);

  return (
    <DataContext.Provider
      value={{
        users,
        attendances,
        leaveRequests,
        salaryStructures,
        payrolls,
        departments,
        holidays,
        companySettings,
        systemLogs,
        notifications,
        addUser,
        updateUser,
        deleteUser,
        getUserById,
        getUsersByRole,
        getUsersByDepartment,
        checkIn,
        checkOut,
        updateAttendance,
        getAttendanceByUser,
        getAttendanceByDate,
        getTodayAttendance,
        applyLeave,
        approveLeave,
        rejectLeave,
        cancelLeave,
        getLeaveRequestsByUser,
        getPendingLeaveRequests,
        addSalaryStructure,
        updateSalaryStructure,
        addDepartment,
        updateDepartment,
        addHoliday,
        updateHoliday,
        deleteHoliday,
        updateCompanySettings,
        addNotification,
        markNotificationRead,
        getUnreadNotifications,
        addSystemLog,
        getEmployeeCount,
        getPresentTodayCount,
        getAbsentTodayCount,
        getOnLeaveTodayCount,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
