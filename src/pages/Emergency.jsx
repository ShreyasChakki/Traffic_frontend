import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Ambulance, Flame, Shield, X, Plus, CheckCircle, Navigation, Lock } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import PermissionGate from '../components/PermissionGate';
import { usePermissions } from '../hooks/usePermissions';
import { PERMISSIONS } from '../utils/rolePermissions';
import {
  generateMockAlerts,
  getPriorityColors,
  getTimeAgo,
  formatETA,
  getStatusColor,
  generateAlertHistory
} from '../utils/emergencyHelpers';

const Emergency = () => {
  const { can, isViewer, roleInfo } = usePermissions();
  const [alerts, setAlerts] = useState(generateMockAlerts());
  const [showForm, setShowForm] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [history] = useState(generateAlertHistory());

  const canCreate = can(PERMISSIONS.CREATE_EMERGENCY);
  const canResolve = can(PERMISSIONS.RESOLVE_EMERGENCY);

  // Update time ago every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts(prev => [...prev]);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Update ETA countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts(prev => prev.map(alert => ({
        ...alert,
        eta: Math.max(0, alert.eta - 1)
      })));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClearRoute = (alertId) => {
    toast.success('Route clearing initiated...', { icon: '🚨' });
    setTimeout(() => {
      setAlerts(prev => prev.map(a =>
        a.id === alertId ? { ...a, status: 'enroute' } : a
      ));
      toast.success('Route cleared successfully!', { icon: '✅' });
    }, 2000);
  };

  const handleResolve = (alertId) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
    toast.success('Alert marked as resolved', { icon: '✅' });
  };

  const getIcon = (type) => {
    const icons = { ambulance: Ambulance, fire: Flame, police: Shield, accident: AlertTriangle };
    return icons[type] || AlertTriangle;
  };

  const activeCount = alerts.filter(a => a.status === 'active').length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Emergency Management</h1>
          <p className="text-text-secondary">Real-time emergency alerts and priority routing</p>
          {isViewer && (
            <div className="flex items-center gap-2 mt-2 text-yellow-600 dark:text-yellow-400 text-sm">
              <Lock className="w-4 h-4" />
              <span>View-only mode - Cannot create or resolve emergencies</span>
            </div>
          )}
        </div>
        
        {/* Report Emergency Button - Only for Operators and Admins */}
        <PermissionGate permission={PERMISSIONS.CREATE_EMERGENCY}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-error hover:bg-error/80 text-white rounded-lg font-semibold shadow-[0_0_20px_rgba(220,53,69,0.5)] animate-pulse"
          >
            <Plus className="w-5 h-5" />
            <span>Report Emergency</span>
          </motion.button>
        </PermissionGate>
      </div>

      {/* Active Alerts Banner */}
      <motion.div
        animate={{ boxShadow: activeCount > 0 ? ['0 0 20px rgba(220,53,69,0.3)', '0 0 40px rgba(220,53,69,0.6)', '0 0 20px rgba(220,53,69,0.3)'] : 'none' }}
        transition={{ duration: 2, repeat: Infinity }}
        className="glass rounded-xl p-6 border-2 border-error/30 bg-gradient-to-r from-error/10 to-error/5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              <AlertTriangle className="w-12 h-12 text-error" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold text-error">{activeCount} Active Emergencies</h2>
              <p className="text-text-secondary">Immediate attention required</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Today', value: '7', color: 'text-error' },
              { label: 'Avg Response', value: '4.2m', color: 'text-accent' },
              { label: 'Cleared', value: '15', color: 'text-secondary' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-text-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Alerts List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-semibold text-text-primary">Active Alerts</h3>
          <AnimatePresence>
            {alerts.map((alert, index) => {
              const Icon = getIcon(alert.type);
              const colors = getPriorityColors(alert.priority);
              
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass rounded-xl p-6 border ${colors.border} ${colors.glow} ${alert.priority === 'high' ? 'animate-pulse' : ''}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${colors.bg}`}>
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${colors.bg} ${colors.text}`}>
                            {alert.priority}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(alert.status)}`}>
                            {alert.status}
                          </span>
                        </div>
                        <h4 className="text-lg font-semibold text-text-primary">{alert.location}</h4>
                        <p className="text-sm text-text-secondary">{alert.description}</p>
                        <p className="text-xs text-text-secondary mt-2">{getTimeAgo(alert.timestamp)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-text-secondary">ETA</p>
                      <p className="text-2xl font-bold text-primary">{formatETA(alert.eta)}</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    {alert.status === 'active' && canResolve && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleClearRoute(alert.id)}
                        className="flex-1 px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-lg font-medium transition-colors"
                      >
                        Clear Route
                      </motion.button>
                    )}
                    {canResolve ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleResolve(alert.id)}
                        className="flex-1 px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg font-medium transition-colors"
                      >
                        Mark Resolved
                      </motion.button>
                    ) : (
                      <div className="flex-1 px-4 py-2 bg-gray-500/20 text-gray-500 rounded-lg font-medium flex items-center justify-center gap-2">
                        <Lock className="w-4 h-4" />
                        <span>No Permission</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Route Visualization */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-text-primary">Route Status</h3>
          <div className="glass rounded-xl p-6 border border-text-secondary/10">
            <div className="aspect-square bg-card/30 rounded-lg flex items-center justify-center mb-4">
              <Navigation className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Cleared Signals</span>
                <span className="font-semibold text-secondary">3/5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Route Progress</span>
                <span className="font-semibold text-primary">60%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-xl p-6 max-w-md w-full border border-error/30"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-text-primary">Report Emergency</h3>
                <button onClick={() => setShowForm(false)}>
                  <X className="w-6 h-6 text-text-secondary hover:text-text-primary" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Emergency Type</label>
                  <select className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50">
                    <option>Ambulance</option>
                    <option>Fire</option>
                    <option>Police</option>
                    <option>Accident</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Location</label>
                  <select className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50">
                    <option>MG Road Junction</option>
                    <option>Brigade Road Cross</option>
                    <option>Silk Board</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Priority</label>
                  <div className="flex space-x-4">
                    {['High', 'Medium', 'Low'].map(p => (
                      <label key={p} className="flex items-center space-x-2">
                        <input type="radio" name="priority" className="text-primary" />
                        <span className="text-sm text-text-primary">{p}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => {
                    toast.success('Emergency alert created!');
                    setShowForm(false);
                  }}
                  className="w-full py-3 bg-error hover:bg-error/80 text-white rounded-lg font-semibold transition-colors"
                >
                  Submit Alert
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Emergency;
