/**
 * Planner Service - API calls for journey planning and predictions
 */

import { get, post } from './apiClient';

export const plannerService = {
  /**
   * Calculate optimal journey
   * @param {object} data - Journey data { start, destination, arrivalTime, preferences }
   * @returns {Promise} Optimal departure time and route
   */
  calculateOptimalJourney: async (data) => {
    return post('/planner/calculate', data);
  },

  /**
   * Get congestion patterns
   * @param {object} params - Query params { date, dayOfWeek }
   * @returns {Promise} 24-hour congestion pattern
   */
  getCongestionPatterns: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/planner/congestion${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get available junctions/intersections
   * @returns {Promise} List of junctions for planning
   */
  getJunctions: async () => {
    return get('/planner/junctions');
  },

  /**
   * Get route between two points
   * @param {object} data - Route request { start, destination }
   * @returns {Promise} Route details with intersections
   */
  getRoute: async (data) => {
    return post('/planner/route', data);
  },

  /**
   * Get alternative routes
   * @param {object} data - Route request { start, destination, count: 3 }
   * @returns {Promise} Multiple route options
   */
  getAlternativeRoutes: async (data) => {
    return post('/planner/routes/alternatives', data);
  },

  /**
   * Get travel time prediction
   * @param {object} data - Prediction request { start, destination, departureTime }
   * @returns {Promise} Predicted travel time
   */
  predictTravelTime: async (data) => {
    return post('/planner/predict/travel-time', data);
  },

  /**
   * Get optimal departure times
   * @param {object} data - Request data { start, destination, arrivalTime }
   * @returns {Promise} Multiple departure time options
   */
  getOptimalDepartures: async (data) => {
    return post('/planner/optimal-departures', data);
  },

  /**
   * Get historical journey data
   * @param {object} params - Query params { start, destination, days: 30 }
   * @returns {Promise} Historical journey statistics
   */
  getHistoricalJourneys: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/planner/historical${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Save favorite route
   * @param {object} data - Route data { name, start, destination }
   * @returns {Promise} Saved route
   */
  saveFavoriteRoute: async (data) => {
    return post('/planner/favorites', data);
  },

  /**
   * Get user's favorite routes
   * @returns {Promise} List of favorite routes
   */
  getFavoriteRoutes: async () => {
    return get('/planner/favorites');
  },

  /**
   * Delete favorite route
   * @param {string} id - Route ID
   * @returns {Promise} Deletion confirmation
   */
  deleteFavoriteRoute: async (id) => {
    return del(`/planner/favorites/${id}`);
  },

  /**
   * Get traffic predictions for route
   * @param {object} data - Route and time data
   * @returns {Promise} Traffic predictions along route
   */
  getRoutePredictions: async (data) => {
    return post('/planner/predictions', data);
  },

  /**
   * Calculate distance between points
   * @param {object} data - Points data { start, destination }
   * @returns {Promise} Distance in kilometers
   */
  calculateDistance: async (data) => {
    return post('/planner/distance', data);
  },

  /**
   * Get peak hours for route
   * @param {object} data - Route data { start, destination }
   * @returns {Promise} Peak hours analysis
   */
  getRoutePeakHours: async (data) => {
    return post('/planner/peak-hours', data);
  },

  /**
   * Get confidence score for prediction
   * @param {object} data - Prediction data
   * @returns {Promise} Confidence score (0-100)
   */
  getConfidenceScore: async (data) => {
    return post('/planner/confidence', data);
  },
};

export default plannerService;
