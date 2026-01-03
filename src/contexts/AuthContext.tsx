import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types';
import { seedData } from '../data/seedData';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (loginIdOrEmail: string, password: string) => Promise<{ success: boolean; error?: string; requiresPasswordChange?: boolean }>;
  logout: () => void;
  updatePassword: (currentPassword: string, newPassword: string) => boolean;
  updateCurrentUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'hrms_auth';
const USERS_STORAGE_KEY = 'hrms_users';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Get users - always check localStorage first, then fall back to seedData
  const getUsers = (): User[] => {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to parse stored users:', e);
    }
    // Always fall back to seedData if localStorage is empty or invalid
    console.log('Using seedData.users, count:', seedData.users.length);
    return seedData.users;
  };

  // Load auth state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const { userId } = JSON.parse(stored);
        const users = getUsers();
        const user = users.find(u => u.id === userId);
        if (user) {
          setCurrentUser(user);
        }
      } catch (e) {
        console.error('Failed to restore auth state:', e);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (loginIdOrEmail: string, password: string): Promise<{ success: boolean; error?: string; requiresPasswordChange?: boolean }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const users = getUsers();
    
    // Debug: Log what we're searching
    console.log('Login attempt:', { 
      input: loginIdOrEmail.toLowerCase(), 
      totalUsers: users.length,
      availableEmails: users.map(u => u.email.toLowerCase()),
      availableLoginIds: users.map(u => u.loginId.toLowerCase())
    });

    // Find user by login ID or email (case-insensitive)
    const user = users.find(
      u => u.loginId.toLowerCase() === loginIdOrEmail.toLowerCase() || 
           u.email.toLowerCase() === loginIdOrEmail.toLowerCase()
    );

    if (!user) {
      console.log('User not found in', users.length, 'users');
      return { success: false, error: 'Invalid Login ID or Email. Please try again.' };
    }

    console.log('User found:', user.email, 'Checking password...');

    if (user.password !== password) {
      console.log('Password mismatch. Expected:', user.password, 'Got:', password);
      return { success: false, error: 'Invalid password. Please try again.' };
    }

    if (user.status !== 'Active') {
      return { success: false, error: 'Your account is inactive. Please contact HR.' };
    }

    // Update last login and save users to localStorage
    const updatedUser = { ...user, lastLogin: new Date().toISOString() };
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    // Check if first login
    if (user.isFirstLogin) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: user.id, pendingPasswordChange: true }));
      setCurrentUser(updatedUser);
      return { success: true, requiresPasswordChange: true };
    }

    // Set authenticated user
    setCurrentUser(updatedUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: user.id }));

    console.log('Login successful for:', user.email, 'Role:', user.role);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updatePassword = (currentPassword: string, newPassword: string): boolean => {
    if (!currentUser) return false;
    
    // Validate current password
    if (currentUser.password !== currentPassword) {
      return false;
    }

    const users = getUsers();
    const updatedUser = { 
      ...currentUser, 
      password: newPassword, 
      isFirstLogin: false 
    };

    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: currentUser.id }));

    setCurrentUser(updatedUser);
    return true;
  };

  const updateCurrentUser = (updates: Partial<User>) => {
    if (!currentUser) return;

    const users = getUsers();
    const updatedUser = { ...currentUser, ...updates };
    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    setCurrentUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isLoading,
        login,
        logout,
        updatePassword,
        updateCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
