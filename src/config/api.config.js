// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  API_PATH: '/api',
  SOCKET_URL: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  TIMEOUT: 10000
};

// Get full API URL
export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${API_CONFIG.API_PATH}${endpoint}`;
};

// API Endpoints
export const ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    LOGOUT_ALL: '/auth/logout-all',
    ME: '/auth/me',
    PERMISSIONS: '/auth/permissions',
    UPDATE_PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  // Dashboard
  DASHBOARD: {
    STATS: '/dashboard/stats',
    TRAFFIC_STATUS: '/dashboard/traffic-status',
    EVENTS: '/dashboard/events',
    UNREAD_COUNT: '/dashboard/events/unread-count',
    MARK_READ: (id) => `/dashboard/events/${id}/read`,
    MARK_ALL_READ: '/dashboard/events/read-all',
    PERFORMANCE: '/dashboard/performance'
  },
  // Health
  TEST: {
    HEALTH: '/test/health',
    DB: '/test/db'
  }
};
