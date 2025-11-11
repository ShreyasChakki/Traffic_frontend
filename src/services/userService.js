/**
 * User Service - API calls for user management
 */

import { get, post, put, del } from './apiClient';

export const userService = {
  /**
   * Get current user profile
   * @returns {Promise} User profile data
   */
  getCurrentUser: async () => {
    return get('/users/me');
  },

  /**
   * Update current user profile
   * @param {object} data - Profile data { name, email }
   * @returns {Promise} Updated user profile
   */
  updateProfile: async (data) => {
    return put('/users/me', data);
  },

  /**
   * Change password
   * @param {object} data - Password data { currentPassword, newPassword }
   * @returns {Promise} Success confirmation
   */
  changePassword: async (data) => {
    return put('/users/me/password', data);
  },

  /**
   * Get all users (admin only)
   * @param {object} params - Query params { role, limit, page }
   * @returns {Promise} List of users
   */
  getAllUsers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/users${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get user by ID (admin only)
   * @param {string} id - User ID
   * @returns {Promise} User details
   */
  getUserById: async (id) => {
    return get(`/users/${id}`);
  },

  /**
   * Create new user (admin only)
   * @param {object} data - User data { name, email, password, role }
   * @returns {Promise} Created user
   */
  createUser: async (data) => {
    return post('/users', data);
  },

  /**
   * Update user (admin only)
   * @param {string} id - User ID
   * @param {object} data - Update data { name, email, role }
   * @returns {Promise} Updated user
   */
  updateUser: async (id, data) => {
    return put(`/users/${id}`, data);
  },

  /**
   * Delete user (admin only)
   * @param {string} id - User ID
   * @returns {Promise} Deletion confirmation
   */
  deleteUser: async (id) => {
    return del(`/users/${id}`);
  },

  /**
   * Update user role (admin only)
   * @param {string} id - User ID
   * @param {object} data - Role data { role: 'admin'|'operator'|'viewer' }
   * @returns {Promise} Updated user
   */
  updateUserRole: async (id, data) => {
    return put(`/users/${id}/role`, data);
  },

  /**
   * Activate/deactivate user (admin only)
   * @param {string} id - User ID
   * @param {boolean} active - Active status
   * @returns {Promise} Updated user
   */
  setUserStatus: async (id, active) => {
    return put(`/users/${id}/status`, { active });
  },

  /**
   * Get user activity logs
   * @param {string} id - User ID
   * @param {object} params - Query params { limit, startDate, endDate }
   * @returns {Promise} User activity logs
   */
  getUserActivity: async (id, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/users/${id}/activity${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get user statistics
   * @returns {Promise} User statistics (total users, by role, etc.)
   */
  getUserStats: async () => {
    return get('/users/stats');
  },

  /**
   * Upload profile picture
   * @param {FormData} formData - Form data with image file
   * @returns {Promise} Updated profile with image URL
   */
  uploadProfilePicture: async (formData) => {
    return post('/users/me/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  /**
   * Delete profile picture
   * @returns {Promise} Success confirmation
   */
  deleteProfilePicture: async () => {
    return del('/users/me/avatar');
  },
};

export default userService;
