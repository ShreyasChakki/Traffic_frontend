/**
 * RoleGuard Component
 * Conditionally renders children based on user role
 * Usage: <RoleGuard allowedRoles={['owner', 'admin']}><AdminButton /></RoleGuard>
 */

import { useAuth } from '../context/AuthContext';

const RoleGuard = ({ allowedRoles, children, fallback = null }) => {
  const { getUserRole } = useAuth();
  const userRole = getUserRole();

  if (!userRole || !allowedRoles.includes(userRole)) {
    return fallback;
  }

  return children;
};

export default RoleGuard;
