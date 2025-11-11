/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 */

import { get, put } from './apiClient';
import { ENDPOINTS } from '../config/api.config';

/**
 * Get dashboard statistics
 * @returns {Promise} Dashboard stats
 */
export const getDashboardStats = async () => {
  try {
    const response = await get(ENDPOINTS.DASHBOARD.STATS);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get traffic status
 * @returns {Promise} Traffic status data
 */
export const getTrafficStatus = async () => {
  try {
    const response = await get(ENDPOINTS.DASHBOARD.TRAFFIC_STATUS);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get dashboard events
 * @param {Object} params - Query parameters (limit, offset, etc.)
 * @returns {Promise} Events list
 */
export const getEvents = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString 
      ? `${ENDPOINTS.DASHBOARD.EVENTS}?${queryString}`
      : ENDPOINTS.DASHBOARD.EVENTS;
    
    const response = await get(endpoint);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get unread events count
 * @returns {Promise} Unread count
 */
export const getUnreadCount = async () => {
  try {
    const response = await get(ENDPOINTS.DASHBOARD.UNREAD_COUNT);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Mark event as read
 * @param {string} eventId - Event ID
 * @returns {Promise} Update response
 */
export const markEventAsRead = async (eventId) => {
  try {
    const endpoint = ENDPOINTS.DASHBOARD.MARK_READ(eventId);
    const response = await put(endpoint);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Mark all events as read
 * @returns {Promise} Update response
 */
export const markAllEventsAsRead = async () => {
  try {
    const response = await put(ENDPOINTS.DASHBOARD.MARK_ALL_READ);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get performance metrics
 * @param {Object} params - Query parameters (timeRange, etc.)
 * @returns {Promise} Performance data
 */
export const getPerformance = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString 
      ? `${ENDPOINTS.DASHBOARD.PERFORMANCE}?${queryString}`
      : ENDPOINTS.DASHBOARD.PERFORMANCE;
    
    const response = await get(endpoint);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default {
  getDashboardStats,
  getTrafficStatus,
  getEvents,
  getUnreadCount,
  markEventAsRead,
  markAllEventsAsRead,
  getPerformance
};
