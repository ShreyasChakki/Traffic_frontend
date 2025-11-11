/**
 * Services Index - Central export for all API services
 * Import services from here for cleaner imports
 * 
 * Usage:
 * import { trafficService, analyticsService } from '@/services';
 */

export { default as apiClient } from './apiClient';
export { default as authService } from './authService';
export { default as dashboardService } from './dashboardService';
export { trafficService } from './trafficService';
export { analyticsService } from './analyticsService';
export { emergencyService } from './emergencyService';
export { controlService } from './controlService';
export { plannerService } from './plannerService';
export { settingsService } from './settingsService';
export { userService } from './userService';

// Re-export commonly used functions
export { get, post, put, patch, del as delete } from './apiClient';
