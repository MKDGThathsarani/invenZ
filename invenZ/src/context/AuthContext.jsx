// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('auth_user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (e) {
        localStorage.removeItem('auth_user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;

      const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=1B5E20&color=fff&bold=true&size=40`;
      const sessionUser = { ...userData, avatar };

      localStorage.setItem('token', token);
      localStorage.setItem('auth_user', JSON.stringify(sessionUser));

      setUser(sessionUser);
      setIsAuthenticated(true);
      setLoading(false);
      return { user: sessionUser, message: 'Login successful!' };
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setLoading(false);
      throw new Error(err.response?.data?.message || 'Login failed');
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.post('/auth/register', {
        name: userData.name,
        email: userData.email,
        password: userData.password,
      });
      const { token, user: newUser } = response.data;

      const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(newUser.name)}&background=4CAF50&color=fff&bold=true&size=40`;
      const sessionUser = { ...newUser, avatar };

      localStorage.setItem('token', token);
      localStorage.setItem('auth_user', JSON.stringify(sessionUser));

      setUser(sessionUser);
      setIsAuthenticated(true);
      setLoading(false);
      return { user: sessionUser, message: 'Account created successfully!' };
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setLoading(false);
      throw new Error(err.response?.data?.message || 'Registration failed');
    }
  };

  const signup = register;

  const logout = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('auth_user');
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
    return { message: 'Logged out successfully' };
  };

  const updateProfile = async (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    return { user: updatedUser, message: 'Profile updated' };
  };

  const changePassword = async (currentPassword, newPassword) => {
    throw new Error('Password change feature coming soon');
  };

  const forgotPassword = async (email) => {
    throw new Error('Password reset feature coming soon');
  };

  const resetPassword = async (token, password) => {
    throw new Error('Password reset feature coming soon');
  };

  const getCurrentUser = () => user;
  const hasRole = (role) => user?.role === role;

  const value = {
    currentUser: user,
    userProfile: user,
    loading,
    error,
    isAuthenticated,
    login,
    signup,
    logout,
    register,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    getCurrentUser,
    hasRole,
    users: [],
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};