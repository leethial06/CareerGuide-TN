import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('cg_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('cg_token'));
  const [checking, setChecking] = useState(Boolean(localStorage.getItem('cg_token')));

  const logout = useCallback(() => {
    localStorage.removeItem('cg_token');
    localStorage.removeItem('cg_user');
    setToken(null);
    setUser(null);
  }, []);

  const persistAuth = useCallback((nextToken, nextUser) => {
    localStorage.setItem('cg_token', nextToken);
    localStorage.setItem('cg_user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  useEffect(() => {
    if (!token) {
      setChecking(false);
      return;
    }
    const savedRole = user?.role;
    const endpoint = savedRole === 'admin' ? '/admin/me' : '/auth/me';
    api
      .get(endpoint)
      .then((res) => {
        setUser(res.data.user);
        localStorage.setItem('cg_user', JSON.stringify(res.data.user));
      })
      .catch(() => logout())
      .finally(() => setChecking(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        checking,
        isStudent: user?.role === 'student',
        isAdmin: user?.role === 'admin',
        login: persistAuth,
        logout,
        updateUser: (u) => {
          setUser(u);
          localStorage.setItem('cg_user', JSON.stringify(u));
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
