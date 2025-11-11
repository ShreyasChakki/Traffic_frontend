/**
 * Analytics Service - API calls for traffic analytics and reports
 */

import { get, post } from './apiClient';

export const analyticsService = {
  /**
   * Get traffic analytics overview
   * @param {object} params - Query params { dateRange: '7days'|'30days'|'month' }
   * @returns {Promise} Analytics data
   */
  getAnalyticsOverview: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/overview${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get peak hours analysis
   * @param {object} params - Query params { days: 7 }
   * @returns {Promise} Peak hours data (24-hour format)
   */
  getPeakHours: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/peak-hours${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get congestion heatmap data
   * @param {object} params - Query params { days: 7, hours: 24 }
   * @returns {Promise} Heatmap data (days × hours grid)
   */
  getHeatmapData: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/heatmap${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get intersection performance metrics
   * @param {object} params - Query params { limit: 10 }
   * @returns {Promise} Performance data for intersections
   */
  getIntersectionPerformance: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/performance${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get intersection comparison data
   * @returns {Promise} Comparison data (wait time, vehicles, efficiency)
   */
  getIntersectionComparison: async () => {
    return get('/analytics/comparison');
  },

  /**
   * Get traffic metrics
   * @param {object} params - Query params { metric: 'flow'|'waitTime'|'efficiency' }
   * @returns {Promise} Metric data
   */
  getTrafficMetrics: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/metrics${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Export analytics report
   * @param {object} params - Export params { format: 'csv'|'pdf', dateRange: '7days' }
   * @returns {Promise} File blob or download URL
   */
  exportReport: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/export${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get historical traffic data
   * @param {object} params - Query params { startDate, endDate, intersectionId }
   * @returns {Promise} Historical data
   */
  getHistoricalData: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/historical${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get traffic trends
   * @param {object} params - Query params { period: 'daily'|'weekly'|'monthly' }
   * @returns {Promise} Trend data
   */
  getTrafficTrends: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return get(`/analytics/trends${queryString ? '?' + queryString : ''}`);
  },

  /**
   * Get efficiency scores
   * @returns {Promise} Efficiency scores for all intersections
   */
  getEfficiencyScores: async () => {
    return get('/analytics/efficiency');
  },

  /**
   * Generate custom report
   * @param {object} data - Report configuration
   * @returns {Promise} Generated report
   */
  generateCustomReport: async (data) => {
    return post('/analytics/reports/custom', data);
  },
};

export default analyticsService;
