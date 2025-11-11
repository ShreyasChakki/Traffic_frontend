/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

import { post, get, put } from './apiClient';
import { ENDPOINTS } from '../config/api.config';

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise} Registration response
 */
export const register = async (userData) => {
  try {
    const response = await post(ENDPOINTS.AUTH.REGISTER, userData);
    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Login user
 * @param {Object} credentials - Login credentials (email, password)
 * @returns {Promise} Login response with tokens
 */
export const login = async (credentials) => {
  try {
    const response = await post(ENDPOINTS.AUTH.LOGIN, credentials);
    
    // Store tokens if login successful
    if (response.success && response.data) {
      if (response.data.accessToken) {
        localStorage.setItem('accessToken', response.data.accessToken);
      }
      if (response.data.refreshToken) {
        localStorage.setItem('refreshToken', response.data.refreshToken);
      }
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    }
    
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Logout user
 * @returns {Promise} Logout response
 */
export const logout = async () => {
  try {
    await post(ENDPOINTS.AUTH.LOGOUT);
    
    // Clear local storage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    return { success: true };
  } catch (error) {
    // Clear local storage even if API call fails
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    return { success: false, error: error.message };
  }
};

/**
 * Logout from all devices
 * @returns {Promise} Logout response
 */
export const logoutAll = async () => {
  try {
    await post(ENDPOINTS.AUTH.LOGOUT_ALL);
    
    // Clear local storage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get current user profile
 * @returns {Promise} User profile data
 */
export const getCurrentUser = async () => {
  try {
    const response = await get(ENDPOINTS.AUTH.ME);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get user permissions
 * @returns {Promise} User permissions
 */
export const getUserPermissions = async () => {
  try {
    const response = await get(ENDPOINTS.AUTH.PERMISSIONS);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update user profile
 * @param {Object} profileData - Updated profile data
 * @returns {Promise} Update response
 */
export const updateProfile = async (profileData) => {
  try {
    const response = await put(ENDPOINTS.AUTH.UPDATE_PROFILE, profileData);
    
    // Update user in local storage
    if (response.success && response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Change password
 * @param {Object} passwordData - Current and new password
 * @returns {Promise} Change password response
 */
export const changePassword = async (passwordData) => {
  try {
    const response = await put(ENDPOINTS.AUTH.CHANGE_PASSWORD, passwordData);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise} Forgot password response
 */
export const forgotPassword = async (email) => {
  try {
    const response = await post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Reset password with token
 * @param {Object} resetData - Reset token and new password
 * @returns {Promise} Reset password response
 */
export const resetPassword = async (resetData) => {
  try {
    const response = await post(ENDPOINTS.AUTH.RESET_PASSWORD, resetData);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Refresh access token
 * @returns {Promise} Refresh token response
 */
export const refreshToken = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    const response = await post(ENDPOINTS.AUTH.REFRESH, { refreshToken });
    
    if (response.success && response.data.accessToken) {
      localStorage.setItem('accessToken', response.data.accessToken);
      return { success: true, data: response.data };
    }
    
    throw new Error('Token refresh failed');
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default {
  register,
  login,
  logout,
  logoutAll,
  getCurrentUser,
  getUserPermissions,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  refreshToken
};
