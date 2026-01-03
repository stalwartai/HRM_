import type { SalaryStructure, PayrollItem, Attendance, LeaveBalances } from '../types';

// Calculate salary component amount
export function calculateComponentAmount(
  grossSalary: number,
  basicSalary: number,
  calculationType: 'Fixed' | 'Percentage',
  value: number,
  basis?: 'Gross' | 'Basic'
): number {
  if (calculationType === 'Fixed') {
    return value;
  }
  
  const baseAmount = basis === 'Basic' ? basicSalary : grossSalary;
  return Math.round((baseAmount * value) / 100);
}

// Calculate full salary breakdown from structure
export function calculateSalaryBreakdown(
  structure: SalaryStructure,
  employeeGrossSalary?: number,
  workingDays: number = 22,
  presentDays: number = 22
): { earnings: PayrollItem[]; deductions: PayrollItem[]; grossSalary: number; totalEarnings: number; totalDeductions: number; netSalary: number } {
  const earnings: PayrollItem[] = [];
  const deductions: PayrollItem[] = [];
  
  // Use employee's gross salary if provided, otherwise use structure's default
  const grossSalary = employeeGrossSalary || structure.grossSalary;
  
  // First, find basic salary
  let basicSalary = 0;
  const basicComponent = structure.components.find(c => 
    c.name.toLowerCase().includes('basic') && c.type === 'Earning'
  );
  
  if (basicComponent) {
    basicSalary = calculateComponentAmount(
      grossSalary,
      0,
      basicComponent.calculationType,
      basicComponent.value,
      basicComponent.basis
    );
  }
  
  // Calculate pro-ration factor
  const proRationFactor = presentDays / workingDays;
  
  // Calculate all earnings
  for (const component of structure.components) {
    if (component.type === 'Earning') {
      let amount = calculateComponentAmount(
        grossSalary,
        basicSalary,
        component.calculationType,
        component.value,
        component.basis
      );
      
      // Apply pro-ration for absences
      amount = Math.round(amount * proRationFactor);
      
      earnings.push({ name: component.name, amount });
    }
  }
  
  const totalEarnings = earnings.reduce((sum, e) => sum + e.amount, 0);
  
  // Calculate all deductions
  for (const component of structure.components) {
    if (component.type === 'Deduction') {
      let amount = calculateComponentAmount(
        totalEarnings,
        basicSalary,
        component.calculationType,
        component.value,
        component.basis
      );
      
      deductions.push({ name: component.name, amount });
    }
  }
  
  const totalDeductions = deductions.reduce((sum, d) => sum + d.amount, 0);
  const netSalary = totalEarnings - totalDeductions;
  
  return {
    earnings,
    deductions,
    grossSalary,
    totalEarnings,
    totalDeductions,
    netSalary
  };
}

// Calculate attendance deduction
export function calculateAttendanceDeduction(
  grossSalary: number,
  workingDays: number,
  absentDays: number
): number {
  if (absentDays <= 0) return 0;
  const perDaySalary = grossSalary / workingDays;
  return Math.round(perDaySalary * absentDays);
}

// Calculate PF (Provident Fund)
export function calculatePF(basicSalary: number, pfRate: number = 12): number {
  return Math.round((basicSalary * pfRate) / 100);
}

// Calculate Professional Tax (simple slab-based)
export function calculateProfessionalTax(grossSalary: number): number {
  if (grossSalary <= 15000) return 0;
  if (grossSalary <= 20000) return 150;
  return 200;
}

// Calculate TDS (simplified - actual TDS is more complex)
export function calculateTDS(annualIncome: number): number {
  // Simplified new tax regime slabs
  if (annualIncome <= 300000) return 0;
  if (annualIncome <= 600000) return Math.round((annualIncome - 300000) * 0.05);
  if (annualIncome <= 900000) return 15000 + Math.round((annualIncome - 600000) * 0.1);
  if (annualIncome <= 1200000) return 45000 + Math.round((annualIncome - 900000) * 0.15);
  if (annualIncome <= 1500000) return 90000 + Math.round((annualIncome - 1200000) * 0.2);
  return 150000 + Math.round((annualIncome - 1500000) * 0.3);
}

// Calculate monthly TDS from annual
export function calculateMonthlyTDS(annualIncome: number): number {
  return Math.round(calculateTDS(annualIncome) / 12);
}

// Calculate leave balance
export function calculateLeaveBalance(
  totalAllocated: number,
  used: number
): number {
  return Math.max(0, totalAllocated - used);
}

// Check if has sufficient leave balance
export function hasSufficientLeave(
  balances: LeaveBalances,
  leaveType: 'Paid' | 'Sick' | 'Unpaid' | 'Compensatory',
  requestedDays: number
): boolean {
  switch (leaveType) {
    case 'Paid':
      return (balances.paid.total - balances.paid.used) >= requestedDays;
    case 'Sick':
      return (balances.sick.total - balances.sick.used) >= requestedDays;
    case 'Unpaid':
      return true; // Unpaid leave has no limit
    case 'Compensatory':
      return balances.compensatory.available >= requestedDays;
    default:
      return false;
  }
}

// Format currency (INR)
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Calculate percentage
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

// Summarize attendance for a period
export function summarizeAttendance(
  attendances: Attendance[],
  totalWorkingDays: number
): {
  present: number;
  absent: number;
  late: number;
  onLeave: number;
  halfDay: number;
  percentage: number;
} {
  let present = 0;
  let absent = 0;
  let late = 0;
  let onLeave = 0;
  let halfDay = 0;
  
  for (const att of attendances) {
    switch (att.status) {
      case 'Present':
        present++;
        break;
      case 'Late':
        late++;
        present++; // Late still counts as present
        break;
      case 'Absent':
        absent++;
        break;
      case 'OnLeave':
        onLeave++;
        break;
      case 'HalfDay':
        halfDay++;
        present += 0.5;
        break;
    }
  }
  
  const percentage = totalWorkingDays > 0 
    ? Math.round((present / totalWorkingDays) * 100) 
    : 0;
  
  return { present: Math.floor(present), absent, late, onLeave, halfDay, percentage };
}
