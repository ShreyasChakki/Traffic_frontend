import { Shield, Eye, Settings } from 'lucide-react';
import { usePermissions } from '../hooks/usePermissions';

/**
 * RoleBadge Component
 * Displays a visual badge for the user's role
 */
const RoleBadge = ({ role, showIcon = true, size = 'md' }) => {
  const { roleInfo } = usePermissions();
  
  const currentRole = role || roleInfo;
  
  if (!currentRole) return null;

  const roleConfig = {
    admin: {
      icon: Shield,
      bgColor: 'bg-red-500/20',
      textColor: 'text-red-600 dark:text-red-400',
      borderColor: 'border-red-500/30',
    },
    operator: {
      icon: Settings,
      bgColor: 'bg-blue-500/20',
      textColor: 'text-blue-600 dark:text-blue-400',
      borderColor: 'border-blue-500/30',
    },
    viewer: {
      icon: Eye,
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-600 dark:text-green-400',
      borderColor: 'border-green-500/30',
    },
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const config = roleConfig[currentRole.name?.toLowerCase() || currentRole];
  const Icon = config?.icon;

  if (!config) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${config.bgColor} ${config.textColor} ${config.borderColor} ${sizeClasses[size]} font-medium`}
    >
      {showIcon && Icon && <Icon className={iconSizes[size]} />}
      <span className="capitalize">
        {typeof currentRole === 'string' ? currentRole : currentRole.name}
      </span>
    </span>
  );
};

export default RoleBadge;
