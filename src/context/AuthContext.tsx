import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// ---- Types ----
interface User {
  email: string;
  name: string;
  role: 'admin' | 'viewer';
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

interface AuthProviderProps {
  children: ReactNode;
}

// ---- Context ----
const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// ---- Provider ----
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string): { success: boolean; error?: string } => {
    const users: Record<string, User> = {
      'admin@example.com': {
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff',
      },
      'viewer@example.com': {
        email: 'viewer@example.com',
        name: 'Viewer User',
        role: 'viewer',
        avatar: 'https://ui-avatars.com/api/?name=Viewer+User&background=10b981&color=fff',
      },
    };

    if (
      (email === 'admin@example.com' || email === 'viewer@example.com') &&
      password === 'password123'
    ) {
      const userData = users[email];
      setUser(userData);
      sessionStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = (): void => {
    setUser(null);
    sessionStorage.removeItem('user');
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
