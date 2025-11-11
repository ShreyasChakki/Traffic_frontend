/**
 * Emergency Service - API calls for emergency management
 */

import { get, post, put, del } from './apiClient';

export const emergencyService = {
  /**
   * Get all active emergencies
   * @returns {Promise} List of active emergency alerts
   */
  getActiveEmergencies: async () => {
    return get('/emergencies');
  },

  /**
   * Get emergency by ID
   * @param {string} id - Emergency ID
   * @returns {Promise} Emergency details
   */
  getEmergencyById: async (id) => {
    return get(`/emergencies/${id}`);
  },

  /**
   * Create new emergency alert
   * @param {object} data - Emergency data
   * @returns {Promise} Created emergency
   */
  createEmergency: async (data) => {
    return post('/emergencies', data);
  },

  /**
   * Clear route for emergency vehicle
   * @param {string} id - Emergency ID
   * @param {object} data - Route data { intersectionIds: [], priority: 'critical' }
   * @returns {Promise} Updated emergency
   */
  clearRoute: async (id, data = {}) => {
    return put(`/emergencies/${id}/clear-route`, data);
  },

  /**
   * Resolve emergency
   * @param {string} id - Emergency ID
   * @param {object} data - Resolution data { notes, resolvedBy }
   * @returns {Promise} Resolved emergency
   */
  resolveEmergency: async (id, data = {}) => {
    return put(`/emergencies/${id}/resolve`, data);
  },

  /**
   * Update emergency status
   * @param {string} id - Emergency ID
   * @param {object} data - Status update { status: 'active'|'enroute'|'resolved' }
   * @returns {Promise} Updated emergency
   */
  updateEmergencyStatus: async (id, data) => {
    return put(`/emergencies/${id}/status`, data);
  },

  /**
   * Get emergency history
   * @param {object} params - Query params { limit: 50, status: 'resolved' }
   * @returns {Promise} Historical emergencies
   */
  getEmergencyHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/emergencies/history${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get emergency statistics
   * @param {object} params - Query params { startDate, endDate }
   * @returns {Promise} Emergency statistics
   */
  getEmergencyStats: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/emergencies/stats${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Delete emergency (admin only)
   * @param {string} id - Emergency ID
   * @returns {Promise} Deletion confirmation
   */
  deleteEmergency: async (id) => {
    return del(`/emergencies/${id}`);
  },

  /**
   * Get optimal route for emergency vehicle
   * @param {object} data - Route request { start, destination, vehicleType }
   * @returns {Promise} Optimal route with ETA
   */
  getOptimalRoute: async (data) => {
    return post('/emergencies/route/optimal', data);
  },

  /**
   * Update emergency ETA
   * @param {string} id - Emergency ID
   * @param {object} data - ETA data { eta: 300 }
   * @returns {Promise} Updated emergency
   */
  updateETA: async (id, data) => {
    return put(`/emergencies/${id}/eta`, data);
  },

  /**
   * Get nearby intersections for emergency
   * @param {string} id - Emergency ID
   * @param {number} radius - Radius in meters (default: 1000)
   * @returns {Promise} Nearby intersections
   */
  getNearbyIntersections: async (id, radius = 1000) => {
    return get(`/emergencies/${id}/nearby?radius=${radius}`);
  },
};

export default emergencyService;
