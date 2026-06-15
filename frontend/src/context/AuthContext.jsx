import { createContext, useContext, useEffect, useState } from 'react';

import { request } from '../api';

const AuthContext = createContext(null);
const STORAGE_KEY = 'eventreg_auth';

function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (auth) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [auth]);

  const login = async (credentials) => {
    const data = await request('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    setAuth(data);
    return data;
  };

  const register = async (payload) => {
    return request('/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  };

  const logout = () => setAuth(null);

  return (
    <AuthContext.Provider
      value={{
        auth,
        user: auth?.user ?? null,
        token: auth?.access ?? null,
        login,
        logout,
        register,
        isAuthenticated: Boolean(auth?.access),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export { AuthProvider, useAuth };
