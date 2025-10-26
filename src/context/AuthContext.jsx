import { createContext, useContext, useState, useEffect } from 'react';
import { getSession, clearSession, isAuthenticated } from '../utils/localStorage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated on mount
    const session = getSession();
    if (session) {
      setUser({
        id: session.userId,
        email: session.email,
        name: session.name
      });
    }
    setLoading(false);
  }, []);

  const login = (session) => {
    setUser({
      id: session.userId,
      email: session.email,
      name: session.name
    });
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: isAuthenticated(),
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
