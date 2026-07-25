import { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service.js';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem('ld_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const current = await authService.getCurrentAdmin();
        setAdmin(current);
      } catch {
        localStorage.removeItem('ld_token');
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const login = useCallback(async (email, password) => {
    const { token, email: adminEmail } = await authService.login(email, password);
    localStorage.setItem('ld_token', token);
    setAdmin({ email: adminEmail });
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem('ld_token');
      setAdmin(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
