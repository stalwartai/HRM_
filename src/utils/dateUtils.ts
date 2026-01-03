import { format, parseISO, differenceInMinutes, differenceInDays, addDays, isSameDay } from 'date-fns';

// Format date to display string
export function formatDate(date: string | Date, formatStr: string = 'MMM dd, yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr);
}

// Format time
export function formatTime(time: string): string {
  if (!time) return '--:--';
  const [hours, minutes] = time.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Calculate working hours from check-in and check-out
export function calculateWorkingHours(checkIn?: string, checkOut?: string): number {
  if (!checkIn || !checkOut) return 0;
  
  const today = new Date().toISOString().split('T')[0];
  const checkInDate = new Date(`${today}T${checkIn}`);
  const checkOutDate = new Date(`${today}T${checkOut}`);
  
  const minutes = differenceInMinutes(checkOutDate, checkInDate);
  return Math.max(0, minutes / 60);
}

// Format hours to display string
export function formatHours(hours: number): string {
  if (hours <= 0) return '0h 0m';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
}

// Calculate working days between two dates (excluding weekends and holidays)
export function calculateWorkingDays(
  startDate: string,
  endDate: string,
  holidays: string[] = [],
  weekendDays: number[] = [0, 6]
): number {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  let count = 0;
  let current = start;

  while (current <= end) {
    const dayOfWeek = current.getDay();
    const dateStr = format(current, 'yyyy-MM-dd');
    
    if (!weekendDays.includes(dayOfWeek) && !holidays.includes(dateStr)) {
      count++;
    }
    current = addDays(current, 1);
  }

  return count;
}

// Check if a date is a working day
export function isWorkingDay(
  date: Date,
  holidays: string[] = [],
  weekendDays: number[] = [0, 6]
): boolean {
  const dayOfWeek = date.getDay();
  const dateStr = format(date, 'yyyy-MM-dd');
  return !weekendDays.includes(dayOfWeek) && !holidays.includes(dateStr);
}

// Get dates between two dates
export function getDatesBetween(startDate: string, endDate: string): Date[] {
  const dates: Date[] = [];
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  let current = start;

  while (current <= end) {
    dates.push(new Date(current));
    current = addDays(current, 1);
  }

  return dates;
}

// Calculate days difference
export function daysDifference(date1: string, date2: string): number {
  return differenceInDays(parseISO(date2), parseISO(date1));
}

// Get current time in HH:MM format
export function getCurrentTime(): string {
  const now = new Date();
  return format(now, 'HH:mm');
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

// Check if time is late (after grace period)
export function isLateCheckin(
  checkInTime: string,
  standardTime: string = '09:00',
  graceMinutes: number = 15
): boolean {
  const today = new Date().toISOString().split('T')[0];
  const checkIn = new Date(`${today}T${checkInTime}`);
  const standard = new Date(`${today}T${standardTime}`);
  const graceEnd = addDays(standard, 0); // same day
  graceEnd.setMinutes(graceEnd.getMinutes() + graceMinutes);
  
  return checkIn > graceEnd;
}

// Calculate late minutes
export function calculateLateMinutes(
  checkInTime: string,
  standardTime: string = '09:00'
): number {
  const today = new Date().toISOString().split('T')[0];
  const checkIn = new Date(`${today}T${checkInTime}`);
  const standard = new Date(`${today}T${standardTime}`);
  
  const minutes = differenceInMinutes(checkIn, standard);
  return Math.max(0, minutes);
}

// Get month name
export function getMonthName(month: number): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month - 1] || '';
}

// Get days in month
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

// Parse date string safely
export function parseDate(dateStr: string): Date {
  return parseISO(dateStr);
}

// Check if two dates are the same day
export function isSameDayCheck(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}
