/**
 * Role-Based Access Control (RBAC) Configuration
 * Defines permissions and access levels for each user role
 */

// Define all available permissions
export const PERMISSIONS = {
  // Dashboard permissions
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_ANALYTICS: 'view_analytics',
  
  // Map permissions
  VIEW_MAP: 'view_map',
  
  // Control permissions
  VIEW_CONTROL_PANEL: 'view_control_panel',
  MODIFY_SIGNALS: 'modify_signals',
  OVERRIDE_SIGNALS: 'override_signals',
  
  // Emergency permissions
  VIEW_EMERGENCY: 'view_emergency',
  CREATE_EMERGENCY: 'create_emergency',
  RESOLVE_EMERGENCY: 'resolve_emergency',
  
  // Planner permissions
  VIEW_PLANNER: 'view_planner',
  CREATE_ROUTES: 'create_routes',
  MODIFY_ROUTES: 'modify_routes',
  
  // Settings permissions
  VIEW_SETTINGS: 'view_settings',
  MODIFY_SETTINGS: 'modify_settings',
  MANAGE_USERS: 'manage_users',
  
  // System permissions
  VIEW_SYSTEM_INFO: 'view_system_info',
  EXPORT_DATA: 'export_data',
};

// Define role configurations
export const ROLES = {
  admin: {
    name: 'Administrator',
    description: 'Full system access with all permissions',
    color: 'red',
    permissions: [
      // All permissions
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_ANALYTICS,
      PERMISSIONS.VIEW_MAP,
      PERMISSIONS.VIEW_CONTROL_PANEL,
      PERMISSIONS.MODIFY_SIGNALS,
      PERMISSIONS.OVERRIDE_SIGNALS,
      PERMISSIONS.VIEW_EMERGENCY,
      PERMISSIONS.CREATE_EMERGENCY,
      PERMISSIONS.RESOLVE_EMERGENCY,
      PERMISSIONS.VIEW_PLANNER,
      PERMISSIONS.CREATE_ROUTES,
      PERMISSIONS.MODIFY_ROUTES,
      PERMISSIONS.VIEW_SETTINGS,
      PERMISSIONS.MODIFY_SETTINGS,
      PERMISSIONS.MANAGE_USERS,
      PERMISSIONS.VIEW_SYSTEM_INFO,
      PERMISSIONS.EXPORT_DATA,
    ],
  },
  operator: {
    name: 'Operator',
    description: 'Can monitor and control traffic signals',
    color: 'blue',
    permissions: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_ANALYTICS,
      PERMISSIONS.VIEW_MAP,
      PERMISSIONS.VIEW_CONTROL_PANEL,
      PERMISSIONS.MODIFY_SIGNALS,
      // No override signals
      PERMISSIONS.VIEW_EMERGENCY,
      PERMISSIONS.CREATE_EMERGENCY,
      PERMISSIONS.RESOLVE_EMERGENCY,
      PERMISSIONS.VIEW_PLANNER,
      PERMISSIONS.CREATE_ROUTES,
      // No modify routes
      PERMISSIONS.VIEW_SETTINGS,
      // No modify settings
      // No manage users
      PERMISSIONS.VIEW_SYSTEM_INFO,
      // No export data
    ],
  },
  viewer: {
    name: 'Viewer',
    description: 'Read-only access to monitor traffic',
    color: 'green',
    permissions: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_ANALYTICS,
      PERMISSIONS.VIEW_MAP,
      PERMISSIONS.VIEW_CONTROL_PANEL,
      // No modify signals
      // No override signals
      PERMISSIONS.VIEW_EMERGENCY,
      // No create emergency
      // No resolve emergency
      PERMISSIONS.VIEW_PLANNER,
      // No create routes
      // No modify routes
      PERMISSIONS.VIEW_SETTINGS,
      // No modify settings
      // No manage users
      PERMISSIONS.VIEW_SYSTEM_INFO,
      // No export data
    ],
  },
};

// Define which pages are accessible to which roles
export const PAGE_ACCESS = {
  '/': ['admin', 'operator', 'viewer'],
  '/map': ['admin', 'operator', 'viewer'],
  '/analytics': ['admin', 'operator', 'viewer'],
  '/control': ['admin', 'operator', 'viewer'],
  '/emergency': ['admin', 'operator', 'viewer'],
  '/planner': ['admin', 'operator', 'viewer'],
  '/settings': ['admin', 'operator', 'viewer'],
};

// Helper function to check if user has permission
export const hasPermission = (userRole, permission) => {
  if (!userRole || !ROLES[userRole]) return false;
  return ROLES[userRole].permissions.includes(permission);
};

// Helper function to check if user can access page
export const canAccessPage = (userRole, pagePath) => {
  if (!userRole || !PAGE_ACCESS[pagePath]) return false;
  return PAGE_ACCESS[pagePath].includes(userRole);
};

// Helper function to get role info
export const getRoleInfo = (userRole) => {
  return ROLES[userRole] || null;
};

// Helper function to get all permissions for a role
export const getRolePermissions = (userRole) => {
  if (!userRole || !ROLES[userRole]) return [];
  return ROLES[userRole].permissions;
};

// Helper to check multiple permissions (user must have ALL)
export const hasAllPermissions = (userRole, permissions) => {
  return permissions.every(permission => hasPermission(userRole, permission));
};

// Helper to check multiple permissions (user must have ANY)
export const hasAnyPermission = (userRole, permissions) => {
  return permissions.some(permission => hasPermission(userRole, permission));
};
