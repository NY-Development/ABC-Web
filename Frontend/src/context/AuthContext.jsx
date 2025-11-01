import React, { createContext, useState, useEffect, useContext, useRef } from 'react';
import { registerUser, loginUser, getUserProfile, logoutUser } from '../services/auth';
import { useLocation } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const allowedPaths = ['/bakeries', '/additionalInfo', '/owner'];
    const currentPath = location.pathname;

    // Run only when the current path is one of the allowed ones
    if (allowedPaths.includes(currentPath)) {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        fetchUserProfile(storedToken);
      } else {
        setLoading(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const fetchUserProfile = async (token) => {
    try {
      const profile = await getUserProfile(token);
      setUser(profile); // ✅ fixed typo
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      logout(); // clear session if invalid token
    } finally {
      setLoading(false);
    }
  };

  const setTokenAndFetchUser = async (token) => {
    try {
      localStorage.setItem("token", token);
      await fetchUserProfile(token);
    } catch (err) {
      console.error("OAuth token setup failed:", err);
    }
  };


  const register = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const res = await registerUser(userData);
      return { success: true, message: res.message };
    } catch (error) {
      console.error('Registration failed:', error);

      const message =
        error.response?.data?.message || 'Registration failed. Please try again.';
      setError(message);

      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };


  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      const data = await loginUser({ email, password });

      if (data.token && data.user) {
        localStorage.setItem('token', data.token);
        // setUser(data.user);
      }

      return data.user; // ✅ return user to Login.jsx
    } catch (error) {
      console.error('Login failed:', error);
      setError(error.response?.data?.message || 'Login failed');
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      localStorage.clear('token');
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    setTokenAndFetchUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;