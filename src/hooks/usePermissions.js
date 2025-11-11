import { useAuth } from '../context/AuthContext';
import { hasPermission, hasAllPermissions, hasAnyPermission, getRoleInfo, canAccessPage } from '../utils/rolePermissions';

/**
 * Custom hook for checking user permissions
 * Makes it easy to check permissions in any component
 */
export const usePermissions = () => {
  const { user } = useAuth();
  const userRole = user?.role;

  return {
    // Check single permission
    can: (permission) => hasPermission(userRole, permission),
    
    // Check if user has all permissions
    canAll: (permissions) => hasAllPermissions(userRole, permissions),
    
    // Check if user has any of the permissions
    canAny: (permissions) => hasAnyPermission(userRole, permissions),
    
    // Check page access
    canAccessPage: (pagePath) => canAccessPage(userRole, pagePath),
    
    // Get role info
    roleInfo: getRoleInfo(userRole),
    
    // Get current role
    role: userRole,
    
    // Role checks
    isAdmin: userRole === 'admin',
    isOperator: userRole === 'operator',
    isViewer: userRole === 'viewer',
  };
};
