import { usePermissions } from '../hooks/usePermissions';

/**
 * PermissionGate Component
 * Conditionally renders children based on user permissions
 * 
 * Usage:
 * <PermissionGate permission="modify_signals">
 *   <button>Modify Signal</button>
 * </PermissionGate>
 */
const PermissionGate = ({ 
  permission, 
  permissions, 
  requireAll = false, 
  fallback = null,
  children 
}) => {
  const { can, canAll, canAny } = usePermissions();

  let hasAccess = false;

  if (permission) {
    // Single permission check
    hasAccess = can(permission);
  } else if (permissions) {
    // Multiple permissions check
    hasAccess = requireAll ? canAll(permissions) : canAny(permissions);
  }

  if (!hasAccess) {
    return fallback;
  }

  return children;
};

export default PermissionGate;
