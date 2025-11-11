/**
 * Control Service - API calls for traffic signal control
 */

import { get, post, put } from './apiClient';

export const controlService = {
  /**
   * Get signal control status for intersection
   * @param {string} intersectionId - Intersection ID
   * @returns {Promise} Control status
   */
  getControlStatus: async (intersectionId) => {
    return get(`/control/${intersectionId}/status`);
  },

  /**
   * Manual signal override
   * @param {string} intersectionId - Intersection ID
   * @param {object} data - Override data { signal: 'red'|'yellow'|'green', duration: 60, reason: 'manual' }
   * @returns {Promise} Override confirmation
   */
  overrideSignal: async (intersectionId, data) => {
    return post(`/control/${intersectionId}/override`, data);
  },

  /**
   * Reset signal to automatic mode
   * @param {string} intersectionId - Intersection ID
   * @returns {Promise} Reset confirmation
   */
  resetToAuto: async (intersectionId) => {
    return post(`/control/${intersectionId}/reset`);
  },

  /**
   * Get signal schedule for intersection
   * @param {string} intersectionId - Intersection ID
   * @returns {Promise} 24-hour signal schedule
   */
  getSignalSchedule: async (intersectionId) => {
    return get(`/control/${intersectionId}/schedule`);
  },

  /**
   * Update signal schedule
   * @param {string} intersectionId - Intersection ID
   * @param {object} data - Schedule data { schedule: [...] }
   * @returns {Promise} Updated schedule
   */
  updateSignalSchedule: async (intersectionId, data) => {
    return put(`/control/${intersectionId}/schedule`, data);
  },

  /**
   * Get activity logs for intersection
   * @param {string} intersectionId - Intersection ID
   * @param {object} params - Query params { limit: 50, startDate, endDate }
   * @returns {Promise} Activity logs
   */
  getActivityLogs: async (intersectionId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/control/${intersectionId}/logs${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get all activity logs (system-wide)
   * @param {object} params - Query params { limit: 100, userId, action }
   * @returns {Promise} All activity logs
   */
  getAllActivityLogs: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/control/logs${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get signal timing configuration
   * @param {string} intersectionId - Intersection ID
   * @returns {Promise} Timing configuration
   */
  getSignalTiming: async (intersectionId) => {
    return get(`/control/${intersectionId}/timing`);
  },

  /**
   * Update signal timing
   * @param {string} intersectionId - Intersection ID
   * @param {object} data - Timing data { green: 60, yellow: 5, red: 45 }
   * @returns {Promise} Updated timing
   */
  updateSignalTiming: async (intersectionId, data) => {
    return put(`/control/${intersectionId}/timing`, data);
  },

  /**
   * Get control permissions for user
   * @returns {Promise} User's control permissions
   */
  getControlPermissions: async () => {
    return get('/control/permissions');
  },

  /**
   * Bulk signal override (multiple intersections)
   * @param {object} data - Bulk override data { intersectionIds: [], signal: 'green', duration: 60 }
   * @returns {Promise} Bulk override confirmation
   */
  bulkOverride: async (data) => {
    return post('/control/bulk-override', data);
  },

  /**
   * Get current overrides (system-wide)
   * @returns {Promise} List of active overrides
   */
  getActiveOverrides: async () => {
    return get('/control/overrides/active');
  },

  /**
   * Cancel override
   * @param {string} overrideId - Override ID
   * @returns {Promise} Cancellation confirmation
   */
  cancelOverride: async (overrideId) => {
    return post(`/control/overrides/${overrideId}/cancel`);
  },

  /**
   * Get adaptive algorithm settings
   * @param {string} intersectionId - Intersection ID
   * @returns {Promise} Algorithm settings
   */
  getAdaptiveSettings: async (intersectionId) => {
    return get(`/control/${intersectionId}/adaptive`);
  },

  /**
   * Update adaptive algorithm
   * @param {string} intersectionId - Intersection ID
   * @param {object} data - Algorithm data { algorithm: 'standard'|'aggressive'|'conservative' }
   * @returns {Promise} Updated settings
   */
  updateAdaptiveAlgorithm: async (intersectionId, data) => {
    return put(`/control/${intersectionId}/adaptive`, data);
  },
};

export default controlService;
