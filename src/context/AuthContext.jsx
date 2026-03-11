import { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USER } from '../constants/projects';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('cfm_user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('cfm_dark') === 'true';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('cfm_dark', darkMode);
  }, [darkMode]);

  const login = (email, password) => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      const userData = { email, name: MOCK_USER.name, role: MOCK_USER.role, avatar: MOCK_USER.avatar };
      setUser(userData);
      sessionStorage.setItem('cfm_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password. Try test@test.com / 123456' };
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('cfm_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, darkMode, setDarkMode }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
