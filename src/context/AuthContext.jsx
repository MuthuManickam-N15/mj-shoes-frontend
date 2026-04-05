import { createContext, useState, useContext } from 'react';
import { loginApi, registerApi, clearToken } from '../services/authService';
 
export const AuthContext = createContext();
 
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('mj_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
 
  const [authError, setAuthError] = useState('');
 
  const login = async (email, password) => {
    try {
      const userData = await loginApi(email, password);
      setUser(userData);
      localStorage.setItem('mj_user', JSON.stringify(userData));
      setAuthError('');
      return true;
    } catch (err) {
      setAuthError(err.message || 'Login failed. Please try again.');
      return false;
    }
  };
 
  const register = async (name, email, password) => {
    try {
      const userData = await registerApi(name, email, password);
      setUser(userData);
      localStorage.setItem('mj_user', JSON.stringify(userData));
      setAuthError('');
      return true;
    } catch (err) {
      setAuthError(err.message || 'Registration failed. Please try again.');
      return false;
    }
  };
 
  const logout = () => {
    setUser(null);
    clearToken();
    localStorage.removeItem('mj_user');
  };
 
  return (
    <AuthContext.Provider value={{
      user, login, register, logout,
      authError, setAuthError,
      isLoggedIn: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}
 
export const useAuth = () => useContext(AuthContext);