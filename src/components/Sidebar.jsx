import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  BarChart3,
  Gauge,
  AlertTriangle,
  Clock,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock,
  Shield,
} from 'lucide-react';
import { usePermissions } from '../hooks/usePermissions';
import { PERMISSIONS } from '../utils/rolePermissions';
import RoleBadge from './RoleBadge';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { can, role, roleInfo } = usePermissions();

  // Navigation items configuration with permission requirements
  const navItems = [
    { 
      path: '/', 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      color: 'text-primary',
      permission: PERMISSIONS.VIEW_DASHBOARD,
    },
    { 
      path: '/map', 
      icon: Map, 
      label: 'Live Map', 
      color: 'text-secondary',
      permission: PERMISSIONS.VIEW_MAP,
    },
    { 
      path: '/analytics', 
      icon: BarChart3, 
      label: 'Analytics', 
      color: 'text-accent',
      permission: PERMISSIONS.VIEW_ANALYTICS,
    },
    { 
      path: '/control', 
      icon: Gauge, 
      label: 'Control Panel', 
      color: 'text-primary',
      permission: PERMISSIONS.VIEW_CONTROL_PANEL,
    },
    { 
      path: '/emergency', 
      icon: AlertTriangle, 
      label: 'Emergency', 
      color: 'text-error',
      permission: PERMISSIONS.VIEW_EMERGENCY,
    },
    { 
      path: '/planner', 
      icon: Clock, 
      label: 'Planner', 
      color: 'text-glow',
      permission: PERMISSIONS.VIEW_PLANNER,
    },
    { 
      path: '/settings', 
      icon: Settings, 
      label: 'Settings', 
      color: 'text-text-secondary',
      permission: PERMISSIONS.VIEW_SETTINGS,
    },
  ];

  // Add Admin Panel for owners only
  const adminNavItems = role === 'owner' ? [
    { 
      path: '/admin', 
      icon: Shield, 
      label: 'Admin Panel', 
      color: 'text-purple-500',
      permission: null, // Owner-only, no permission check needed
    },
  ] : [];

  // Filter nav items based on user permissions and combine with admin items
  const visibleNavItems = [
    ...navItems.filter(item => can(item.permission)),
    ...adminNavItems
  ];

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300, opacity: 0 }}
        animate={{
          x: 0,
          opacity: 1,
          width: isCollapsed ? '64px' : '240px',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="fixed left-0 top-16 bottom-0 z-40 gradient-card border-r border-text-secondary/10 overflow-hidden"
      >
        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`absolute top-4 w-8 h-8 rounded-full bg-primary/80 hover:bg-primary text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50 ${
            isCollapsed ? 'left-1/2 -translate-x-1/2' : 'right-3'
          }`}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </motion.button>

        {/* Role Badge */}
        <AnimatePresence>
          {!isCollapsed && roleInfo && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-3 pt-4 pb-2"
            >
              <div className="glass-light rounded-lg p-3">
                <p className="text-xs text-text-secondary mb-2">Your Role</p>
                <RoleBadge size="sm" />
                <p className="text-xs text-text-secondary/70 mt-2">{roleInfo.description}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Items */}
        <nav className="pt-4 pb-24 px-3 space-y-3 overflow-y-auto h-full">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-r from-primary/20 to-glow/10 border border-primary/30 glow-effect'
                    : 'hover:bg-card/50 hover:scale-105'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-glow"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`flex-shrink-0 ${item.color} ${
                      isActive ? 'drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]' : ''
                    }`}
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.div>

                  {/* Label */}
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className={`font-medium whitespace-nowrap ${
                          isActive ? 'text-text-primary' : 'text-text-secondary'
                        } group-hover:text-text-primary`}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section - Version Info */}
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-4 left-0 right-0 px-6"
            >
              <div className="glass-light rounded-lg p-3 text-center">
                <p className="text-xs text-text-secondary">Version 1.0.0</p>
                <p className="text-xs text-text-secondary/70 mt-1">© 2024 Smart Traffic</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>

      {/* Spacer for content */}
      <div
        className={`transition-all duration-300 ${
          isCollapsed ? 'ml-16' : 'ml-60'
        }`}
      />
    </>
  );
};

export default Sidebar;
