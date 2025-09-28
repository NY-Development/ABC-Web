import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, getUserProfile } from '../services/auth';
import { use } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Error state

  // Load user from local storage on initial render
  useEffect(() => {
    const storedToken = sessionStorage.getItem('token');
    if (storedToken) {
      fetchUserProfile(storedToken);
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchUserProfile = async (token) => {
    try {
      const profile = await getUserProfile(token);
      setUser(profile);
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null); // Reset error state
    try {
      const data = await loginUser({ email, password });
      console.log(data);
      sessionStorage.setItem('token', data.token);
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.response?.data?.message || 'Login failed');
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    sessionStorage.removeItem('token');
    setUser(null);
  };

  const authContextValue = {
    user,
    loading,
    error,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;