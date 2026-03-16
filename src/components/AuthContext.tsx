import React, { createContext, useContext, useState, useCallback } from 'react';
import { UserAccount } from '../types';
import { ACCOUNTS } from '../data';

interface AuthContextType {
  currentUser: UserAccount | null;
  login: (email: string, password: string) => UserAccount | null;
  logout: () => void;
  updateProfile: (data: Partial<UserAccount>) => void;
}

const AuthCtx = createContext<AuthContextType>({
  currentUser: null,
  login: () => null,
  logout: () => {},
  updateProfile: () => {},
});

export const useAuth = () => useContext(AuthCtx);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);

  const login = useCallback((email: string, password: string): UserAccount | null => {
    const found = ACCOUNTS.find(
      a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );
    if (found) {
      setCurrentUser(found);
      return found;
    }
    return null;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const updateProfile = useCallback((data: Partial<UserAccount>) => {
    setCurrentUser(prev => prev ? { ...prev, ...data } : null);
  }, []);

  return (
    <AuthCtx.Provider value={{ currentUser, login, logout, updateProfile }}>
      {children}
    </AuthCtx.Provider>
  );
};
