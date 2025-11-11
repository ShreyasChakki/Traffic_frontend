import { motion } from 'framer-motion';
import { Activity, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { formatTime } from '../../utils/signalLogic';

/**
 * ActivityLog Component
 * Shows recent control actions
 */
const ActivityLog = ({ logs }) => {
  const iconMap = {
    CheckCircle,
    XCircle,
    AlertCircle,
    Activity
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass rounded-xl p-6 border border-text-secondary/10"
    >
      <h3 className="text-lg font-semibold text-text-primary mb-4">Activity Log</h3>

      <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
        {logs.length === 0 ? (
          <p className="text-sm text-text-secondary text-center py-8">
            No recent activity
          </p>
        ) : (
          logs.slice(0, 10).map((log, index) => {
            const Icon = iconMap[log.icon] || Activity;
            
            return (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-card/30 transition-colors"
              >
                <div className={`flex-shrink-0 ${
                  log.icon === 'CheckCircle' ? 'text-secondary' :
                  log.icon === 'XCircle' ? 'text-error' :
                  log.icon === 'AlertCircle' ? 'text-accent' :
                  'text-primary'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">{log.action}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-xs text-text-secondary">
                      {formatTime(log.timestamp)}
                    </p>
                    <span className="text-xs text-text-secondary">•</span>
                    <p className="text-xs text-text-secondary">{log.user}</p>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default ActivityLog;
