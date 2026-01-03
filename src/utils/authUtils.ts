// Login ID Generation
// Format: [Company Code (2 chars)][Employee Initials (2 chars)][Year (4 digits)][Serial Number (4 digits)]
// Example: STDM20250001 for Dev Mehta at Stalwart Technologies

export function generateLoginId(
  companyName: string,
  firstName: string,
  lastName: string,
  year: number,
  serialNumber: number
): string {
  // Get first 2 letters of company name (uppercase)
  const companyCode = companyName
    .replace(/[^a-zA-Z]/g, '')
    .substring(0, 2)
    .toUpperCase()
    .padEnd(2, 'X');

  // Get first letter of first name + first letter of last name
  const initials = (
    (firstName.charAt(0) || 'X') +
    (lastName.charAt(0) || 'X')
  ).toUpperCase();

  // Format serial number with leading zeros (4 digits)
  const serial = serialNumber.toString().padStart(4, '0');

  return `${companyCode}${initials}${year}${serial}`;
}

// Generate temporary password
// 12 characters with mixed case, numbers, and special characters
export function generateTempPassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '!@#$%^&*';

  const getRandomChar = (chars: string) => chars[Math.floor(Math.random() * chars.length)];

  // Ensure at least 3 of each type
  let password = '';
  for (let i = 0; i < 3; i++) {
    password += getRandomChar(uppercase);
    password += getRandomChar(lowercase);
    password += getRandomChar(numbers);
  }
  password += getRandomChar(special);
  password += getRandomChar(special);
  password += getRandomChar(special);

  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

// Validate password strength
export interface PasswordValidation {
  isValid: boolean;
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  strength: 'weak' | 'medium' | 'strong';
}

export function validatePassword(password: string): PasswordValidation {
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  const criteriaCount = [hasMinLength, hasUppercase, hasLowercase, hasNumber, hasSpecial].filter(Boolean).length;

  let strength: 'weak' | 'medium' | 'strong' = 'weak';
  if (criteriaCount >= 5) strength = 'strong';
  else if (criteriaCount >= 3) strength = 'medium';

  return {
    isValid: hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial,
    hasMinLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecial,
    strength,
  };
}

// Validate email format
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone number
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s-]{10,}$/;
  return phoneRegex.test(phone);
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Generate request ID (for leave requests, etc.)
export function generateRequestId(prefix: string, year: number, sequence: number): string {
  return `${prefix}-${year}-${sequence.toString().padStart(3, '0')}`;
}

// Simple hash for demo purposes (not secure - just for prototype)
export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

// Get initials from name
export function getInitials(firstName: string, lastName: string): string {
  return ((firstName.charAt(0) || '') + (lastName.charAt(0) || '')).toUpperCase();
}

// Generate color from string (for avatar background)
export function stringToColor(str: string): string {
  const colors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
    '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}
