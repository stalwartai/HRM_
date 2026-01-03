// Type definitions for the HRMS application

export type UserRole = 'Employee' | 'HR' | 'Admin';
export type UserStatus = 'Active' | 'Inactive' | 'OnNotice' | 'Terminated';
export type LeaveType = 'Paid' | 'Sick' | 'Unpaid' | 'Maternity' | 'Paternity' | 'Compensatory';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'HalfDay' | 'OnLeave' | 'Holiday' | 'Weekend';
export type PayrollStatus = 'Draft' | 'Submitted' | 'Approved' | 'Paid' | 'Rejected';

export interface User {
  id: string;
  loginId: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  isFirstLogin: boolean;
  createdAt: string;
  createdBy: string;
  lastLogin?: string;
  
  // Personal Information
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'PreferNotToSay';
  bloodGroup?: string;
  maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  profilePicture?: string;
  
  // Address
  currentAddress?: Address;
  permanentAddress?: Address;
  
  // Emergency Contact
  emergencyContact?: EmergencyContact;
  
  // Employment Information
  department: string;
  designation: string;
  reportingManager?: string;
  employeeType: 'FullTime' | 'PartTime' | 'Contract' | 'Intern';
  workLocation: string;
  joiningDate: string;
  probationEndDate?: string;
  confirmationDate?: string;
  noticePeriod?: number; // in days
  
  // Company Info (for employees)
  companyName?: string;
  companyLogo?: string;
  
  // Salary Info
  salaryStructureId?: string;
  grossSalary?: number;
  
  // Resume/Skills Info
  about?: string;
  skills?: string[];
  certifications?: { name: string; issuer?: string; date?: string }[];
  interests?: string[];
  
  // Additional Private Info
  nationality?: string;
  personalEmail?: string;
  
  // Bank Details
  bankDetails?: {
    accountNumber?: string;
    bankName?: string;
    ifscCode?: string;
    panNumber?: string;
    uanNumber?: string;
  };
  
  // Leave Balances
  leaveBalances: LeaveBalances;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface LeaveBalances {
  paid: { total: number; used: number; };
  sick: { total: number; used: number; };
  unpaid: { used: number; };
  compensatory: { available: number; };
}

export interface Attendance {
  id: string;
  date: string;
  userId: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
  workingHours?: number;
  notes?: string;
  correctedBy?: string;
  correctionReason?: string;
}

export interface LeaveRequest {
  id: string;
  requestId: string; // Human readable ID like LR-2025-001
  userId: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  contactDuringLeave?: string;
  attachments?: string[];
  attachment?: string; // base64 encoded file for sick leave
  attachmentName?: string;
  status: LeaveStatus;
  appliedOn: string;
  approvedBy?: string;
  approvedOn?: string;
  approverComments?: string;
}

export interface SalaryStructure {
  id: string;
  name: string;
  description?: string;
  applicableTo: 'All' | 'Department' | 'Role' | 'Individual';
  applicableValue?: string; // department name or role or employee id
  wageType: 'Monthly' | 'Hourly';
  grossSalary: number;
  components: SalaryComponent[];
  createdAt: string;
  createdBy: string;
  isActive: boolean;
}

export interface SalaryComponent {
  name: string;
  type: 'Earning' | 'Deduction';
  calculationType: 'Fixed' | 'Percentage';
  value: number; // amount or percentage
  basis?: 'Gross' | 'Basic'; // for percentage calculation
  isTaxable: boolean;
}

export interface Payroll {
  id: string;
  month: number;
  year: number;
  status: PayrollStatus;
  employeePayrolls: EmployeePayroll[];
  totalGross: number;
  totalDeductions: number;
  totalNet: number;
  preparedBy?: string;
  preparedOn?: string;
  submittedBy?: string;
  submittedOn?: string;
  approvedBy?: string;
  approvedOn?: string;
  comments?: string;
}

export interface EmployeePayroll {
  userId: string;
  grossSalary: number;
  earnings: PayrollItem[];
  deductions: PayrollItem[];
  totalEarnings: number;
  totalDeductions: number;
  netSalary: number;
  workingDays: number;
  presentDays: number;
  leaveDays: number;
  absentDays: number;
  status: 'OK' | 'NeedsReview' | 'Error';
  notes?: string;
}

export interface PayrollItem {
  name: string;
  amount: number;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
  headId?: string;
  isActive: boolean;
}

export interface Designation {
  id: string;
  name: string;
  department?: string;
  level: number;
  isActive: boolean;
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: 'Public' | 'Company' | 'Regional' | 'Optional';
  isActive: boolean;
}

export interface CompanySettings {
  name: string;
  logo?: string;
  industry?: string;
  registrationNumber?: string;
  taxId?: string;
  address: Address;
  phone: string;
  email: string;
  website?: string;
  fiscalYearStart: number; // month 1-12
  leaveYearStart: number; // month 1-12
  workingHours: {
    startTime: string;
    endTime: string;
    workingDaysPerWeek: number;
    weekendDays: number[];
    graceMinutes: number;
    halfDayHours: number;
    fullDayHours: number;
  };
  leavePolicies: LeavePolicy[];
}

export interface LeavePolicy {
  leaveType: LeaveType;
  annualAllocation: number;
  accrualMethod: 'Annual' | 'Monthly' | 'Quarterly';
  carryForward: boolean;
  maxCarryForward?: number;
  encashable: boolean;
  maxEncashment?: number;
  minNoticeDays: number;
  maxConsecutiveDays: number;
  requiresDocument: boolean;
  documentAfterDays?: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  action: string;
  actionType: 'UserManagement' | 'Salary' | 'Attendance' | 'Leave' | 'Payroll' | 'Settings' | 'Login';
  performedBy: string;
  affectedEntity?: string;
  affectedEntityType?: string;
  beforeValue?: string;
  afterValue?: string;
  ipAddress?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'Info' | 'Success' | 'Warning' | 'Error';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

// Job Posting for Careers page
export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'FullTime' | 'PartTime' | 'Contract' | 'Intern';
  experience: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedOn: string;
  isActive: boolean;
}
