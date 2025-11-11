/**
 * Settings Service - API calls for user settings and preferences
 */

import { get, put, post } from './apiClient';

export const settingsService = {
  /**
   * Get user settings
   * @returns {Promise} User settings object
   */
  getUserSettings: async () => {
    return get('/settings');
  },

  /**
   * Update user settings
   * @param {object} data - Settings data
   * @returns {Promise} Updated settings
   */
  updateSettings: async (data) => {
    return put('/settings', data);
  },

  /**
   * Reset settings to defaults
   * @returns {Promise} Default settings
   */
  resetToDefaults: async () => {
    return post('/settings/reset');
  },

  /**
   * Get system settings (admin only)
   * @returns {Promise} System-wide settings
   */
  getSystemSettings: async () => {
    return get('/settings/system');
  },

  /**
   * Update system settings (admin only)
   * @param {object} data - System settings data
   * @returns {Promise} Updated system settings
   */
  updateSystemSettings: async (data) => {
    return put('/settings/system', data);
  },

  /**
   * Get notification preferences
   * @returns {Promise} Notification settings
   */
  getNotificationSettings: async () => {
    return get('/settings/notifications');
  },

  /**
   * Update notification preferences
   * @param {object} data - Notification settings
   * @returns {Promise} Updated notification settings
   */
  updateNotificationSettings: async (data) => {
    return put('/settings/notifications', data);
  },

  /**
   * Get appearance settings
   * @returns {Promise} Appearance settings (theme, etc.)
   */
  getAppearanceSettings: async () => {
    return get('/settings/appearance');
  },

  /**
   * Update appearance settings
   * @param {object} data - Appearance settings { theme: 'dark'|'light' }
   * @returns {Promise} Updated appearance settings
   */
  updateAppearanceSettings: async (data) => {
    return put('/settings/appearance', data);
  },

  /**
   * Export user data
   * @param {string} format - Export format ('csv'|'json')
   * @returns {Promise} Exported data or download URL
   */
  exportUserData: async (format = 'csv') => {
    return get(`/settings/export?format=${format}`);
  },

  /**
   * Clear cache
   * @returns {Promise} Cache clear confirmation
   */
  clearCache: async () => {
    return post('/settings/cache/clear');
  },

  /**
   * Get data retention settings
   * @returns {Promise} Data retention configuration
   */
  getDataRetention: async () => {
    return get('/settings/data-retention');
  },

  /**
   * Update data retention settings
   * @param {object} data - Retention settings { days: 30, archiveOld: true }
   * @returns {Promise} Updated retention settings
   */
  updateDataRetention: async (data) => {
    return put('/settings/data-retention', data);
  },

  /**
   * Get auto-sync settings
   * @returns {Promise} Auto-sync configuration
   */
  getAutoSyncSettings: async () => {
    return get('/settings/auto-sync');
  },

  /**
   * Update auto-sync settings
   * @param {object} data - Sync settings { enabled: true, interval: '1min' }
   * @returns {Promise} Updated sync settings
   */
  updateAutoSyncSettings: async (data) => {
    return put('/settings/auto-sync', data);
  },

  /**
   * Get advanced settings
   * @returns {Promise} Advanced configuration
   */
  getAdvancedSettings: async () => {
    return get('/settings/advanced');
  },

  /**
   * Update advanced settings
   * @param {object} data - Advanced settings
   * @returns {Promise} Updated advanced settings
   */
  updateAdvancedSettings: async (data) => {
    return put('/settings/advanced', data);
  },
};

export default settingsService;
