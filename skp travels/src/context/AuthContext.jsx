import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { authApi, tokenStorage } from '../services/api';

const AuthContext = createContext(null);

export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  DRIVER: 'driver',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (!tokenStorage.get()) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await authApi.getCurrentUser();
      setUser(res?.user || null);
    } catch {
      tokenStorage.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const register = async (payload) => {
    const res = await authApi.register(payload);
    if (res?.user) {
      setUser(res.user);
    }
    return res;
  };

  const login = async (payload) => {
    const res = await authApi.login(payload);
    if (res?.user) {
      setUser(res.user);
    }
    return res;
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  const value = {
    user,
    role: user?.role || null,
    isAuthenticated: !!user,
    isLoading,
    register,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
