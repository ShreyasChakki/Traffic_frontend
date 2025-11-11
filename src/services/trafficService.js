/**
 * Traffic Service - API calls for intersection and traffic data
 */

import { get, post, put } from './apiClient';

export const trafficService = {
  /**
   * Get all intersections
   * @returns {Promise} List of intersections
   */
  getAllIntersections: async () => {
    return get('/intersections');
  },

  /**
   * Get intersection by ID
   * @param {string} id - Intersection ID
   * @returns {Promise} Intersection details
   */
  getIntersectionById: async (id) => {
    return get(`/intersections/${id}`);
  },

  /**
   * Get real-time status of intersection
   * @param {string} id - Intersection ID
   * @returns {Promise} Current status (signal state, vehicle count, etc.)
   */
  getIntersectionStatus: async (id) => {
    return get(`/intersections/${id}/status`);
  },

  /**
   * Update signal state for intersection
   * @param {string} id - Intersection ID
   * @param {object} data - Signal data { signalState: 'red'|'yellow'|'green', duration: 60 }
   * @returns {Promise} Updated intersection
   */
  updateSignalState: async (id, data) => {
    return put(`/intersections/${id}/signal`, data);
  },

  /**
   * Get traffic flow statistics
   * @param {object} params - Query params { startDate, endDate, intersectionId }
   * @returns {Promise} Traffic statistics
   */
  getTrafficStats: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/traffic/stats${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get real-time traffic data for all intersections
   * @returns {Promise} Real-time traffic data
   */
  getRealTimeTraffic: async () => {
    return get('/traffic/realtime');
  },

  /**
   * Get congestion heatmap data
   * @param {object} params - Query params { days: 7, hours: 24 }
   * @returns {Promise} Heatmap data
   */
  getCongestionHeatmap: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/traffic/heatmap${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Report traffic incident
   * @param {object} data - Incident data { location, type, severity, description }
   * @returns {Promise} Created incident
   */
  reportIncident: async (data) => {
    return post('/traffic/incidents', data);
  },

  /**
   * Get vehicle count for intersection
   * @param {string} id - Intersection ID
   * @returns {Promise} Vehicle count by direction
   */
  getVehicleCount: async (id) => {
    return get(`/intersections/${id}/vehicles`);
  },
};

export default trafficService;
