import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, Clock, RefreshCw, BarChart3, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  getStatusFromVehicles,
  getStatusLabel,
  getSignalColor,
  calculateWaitTime,
  formatTimeAgo
} from '../../utils/mapHelpers';
import { animateCounter } from '../../utils/dashboardHelpers';

/**
 * DetailPopup Component
 * Shows detailed information about selected intersection
 */
const DetailPopup = ({ intersection, onClose, onOverride }) => {
  const navigate = useNavigate();
  const [displayVehicles, setDisplayVehicles] = useState(0);
  const [lastSync, setLastSync] = useState(new Date());
  const [isOverriding, setIsOverriding] = useState(false);

  const status = getStatusFromVehicles(intersection.vehicles);
  const statusLabel = getStatusLabel(status);
  const signalColor = getSignalColor(intersection.signalState);
  const waitTime = calculateWaitTime(intersection.vehicles, intersection.signalState);

  // Animate vehicle counter
  useEffect(() => {
    animateCounter(0, intersection.vehicles, 1000, setDisplayVehicles);
  }, [intersection.vehicles]);

  // Handle override
  const handleOverride = () => {
    setIsOverriding(true);
    onOverride(intersection.id);
    setTimeout(() => {
      setIsOverriding(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center md:items-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-t-2xl md:rounded-2xl p-6 max-w-md w-full mx-4 mb-0 md:mb-4 border border-primary/30 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-text-primary mb-1">
                {intersection.name}
              </h3>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-xs text-text-secondary">Live</span>
                </div>
                <span className="text-xs text-text-secondary">•</span>
                <span className="text-xs text-text-secondary">
                  {formatTimeAgo(lastSync)} sync
                </span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-card/50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </motion.button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center space-x-3 mb-4">
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              status === 'green' ? 'bg-secondary/20 text-secondary' :
              status === 'yellow' ? 'bg-accent/20 text-accent' :
              'bg-error/20 text-error'
            }`}>
              {statusLabel}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">Signal:</span>
              <span className={`text-sm font-semibold ${signalColor} uppercase`}>
                {intersection.signalState}
              </span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Vehicle Count */}
            <div className="glass-light rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-xs text-text-secondary">Vehicles</span>
              </div>
              <motion.p
                key={displayVehicles}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-text-primary"
              >
                {displayVehicles}
              </motion.p>
            </div>

            {/* Wait Time */}
            <div className="glass-light rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-xs text-text-secondary">Wait Time</span>
              </div>
              <p className="text-2xl font-bold text-text-primary">{waitTime}s</p>
            </div>
          </div>

          {/* Warning for congested */}
          {status === 'red' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start space-x-2 p-3 bg-error/10 border border-error/30 rounded-lg mb-4"
            >
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-error">High Congestion</p>
                <p className="text-xs text-text-secondary">Consider signal override or route diversion</p>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOverride}
              disabled={isOverriding}
              className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                isOverriding
                  ? 'bg-secondary/50 text-white cursor-not-allowed'
                  : 'bg-secondary hover:bg-secondary/80 text-white shadow-[0_0_20px_rgba(40,167,69,0.3)]'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isOverriding ? 'animate-spin' : ''}`} />
              <span>{isOverriding ? 'Overriding...' : 'Override'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/analytics')}
              className="flex items-center justify-center space-x-2 px-4 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg font-medium transition-all duration-300 shadow-[0_0_20px_rgba(44,123,229,0.3)]"
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DetailPopup;
