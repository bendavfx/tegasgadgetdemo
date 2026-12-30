import React, { createContext, useContext, useState } from 'react';
import { useToast } from './ToastContext';

export interface UserProfile {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  birthday: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  createdAt: string;
}

interface AuthContextValue {
  user: { email: string } | null;
  currentUser: UserProfile | null;
  signUp: (fullName: string, email: string, password: string) => { success: boolean; message?: string };
  signIn: (email: string, password: string, rememberMe?: boolean) => { success: boolean };
  resetPassword: (email: string, newPassword: string) => { success: boolean };
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => { success: boolean; message?: string };
  changePassword: (currentPassword: string, newPassword: string) => { success: boolean };
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

function readUsers(): UserProfile[] {
  try {
    return JSON.parse(localStorage.getItem('users') || '[]');
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [user, setUser] = useState<{ email: string } | null>(() => {
    const email =
      localStorage.getItem('currentUserEmail') || sessionStorage.getItem('currentUserEmail');
    return email ? { email } : null;
  });
  const [usersVersion, setUsersVersion] = useState(0);

  const users = readUsers();
  const currentUser =
    (user && users.find((u) => u.email.toLowerCase() === user.email.toLowerCase())) || null;

  const signUp = (fullName: string, email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const list = readUsers();
    if (list.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      showToast({ error: true, message: 'User already exists' });
      return { success: false, message: 'User already exists' };
    }
    const newUser: UserProfile = {
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      phone: '',
      birthday: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'Nigeria',
      createdAt: new Date().toISOString(),
    };
    list.push(newUser);
    localStorage.setItem('users', JSON.stringify(list));
    sessionStorage.setItem('currentUserEmail', normalizedEmail);
    setUser({ email: normalizedEmail });
    setUsersVersion((v) => v + 1);
    showToast({ success: true, message: 'Account created successfully!' });
    return { success: true };
  };

  const signIn = (email: string, password: string, rememberMe = false) => {
    const normalizedEmail = email.trim().toLowerCase();
    const list = readUsers();
    const matched = list.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!matched) {
      showToast({ error: true, message: 'Invalid email or password' });
      return { success: false };
    }
    localStorage.removeItem('currentUserEmail');
    sessionStorage.removeItem('currentUserEmail');
    if (rememberMe) {
      localStorage.setItem('currentUserEmail', matched.email);
    } else {
      sessionStorage.setItem('currentUserEmail', matched.email);
    }
    setUser({ email: matched.email });
    showToast({ success: true, message: 'Signed in successfully!' });
    return { success: true };
  };

  const resetPassword = (email: string, newPassword: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const list = readUsers();
    const idx = list.findIndex((u) => u.email.toLowerCase() === normalizedEmail);
    if (idx === -1) {
      showToast({
        info: true,
        message: 'If an account matches this email, recovery instructions have been applied.',
      });
      return { success: true };
    }
    list[idx] = { ...list[idx], password: newPassword };
    localStorage.setItem('users', JSON.stringify(list));
    setUsersVersion((v) => v + 1);
    showToast({ success: true, message: 'Password has been updated. You can now sign in.' });
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('currentUserEmail');
    sessionStorage.removeItem('currentUserEmail');
    setUser(null);
    showToast({ success: true, message: 'Signed out successfully' });
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!currentUser || !user) {
      return { success: false, message: 'Please sign in first.' };
    }
    const list = readUsers();
    const idx = list.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx === -1) {
      return { success: false, message: 'User account not found.' };
    }
    const nextEmail = (updates.email || currentUser.email).trim().toLowerCase();
    if (list.some((u, i) => i !== idx && u.email.toLowerCase() === nextEmail)) {
      showToast({ error: true, message: 'This email address is already in use.' });
      return { success: false, message: 'This email address is already in use.' };
    }
    list[idx] = {
      ...list[idx],
      ...updates,
      fullName: (updates.fullName ?? list[idx].fullName).trim(),
      email: nextEmail,
    };
    localStorage.setItem('users', JSON.stringify(list));
    if (nextEmail !== currentUser.email) {
      if (localStorage.getItem('currentUserEmail')) {
        localStorage.setItem('currentUserEmail', nextEmail);
      }
      if (sessionStorage.getItem('currentUserEmail')) {
        sessionStorage.setItem('currentUserEmail', nextEmail);
      }
      setUser({ email: nextEmail });
    }
    setUsersVersion((v) => v + 1);
    showToast({ success: true, message: 'Profile updated successfully!' });
    return { success: true };
  };

  const changePassword = (currentPassword: string, newPassword: string) => {
    if (!user) return { success: false };
    const list = readUsers();
    const idx = list.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx === -1) return { success: false };
    if (list[idx].password !== currentPassword) {
      showToast({ error: true, message: 'Your current password is incorrect.' });
      return { success: false };
    }
    list[idx] = { ...list[idx], password: newPassword };
    localStorage.setItem('users', JSON.stringify(list));
    setUsersVersion((v) => v + 1);
    showToast({ success: true, message: 'Password changed successfully!' });
    return { success: true };
  };

  void usersVersion;

  return (
    <AuthContext.Provider
      value={{
        user,
        currentUser,
        signUp,
        signIn,
        resetPassword,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
