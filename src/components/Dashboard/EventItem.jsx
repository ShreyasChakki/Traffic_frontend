import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import { getEventColor } from '../../utils/dashboardHelpers';

/**
 * EventItem Component
 * Displays a single event in the events feed
 */
const EventItem = ({ event, index, onClick }) => {
  // Icon mapping
  const iconMap = {
    CheckCircle,
    AlertCircle,
    AlertTriangle
  };

  const IconComponent = iconMap[event.icon] || AlertCircle;
  const colorClass = getEventColor(event.type);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, x: -4 }}
      onClick={() => onClick && onClick(event)}
      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-card/30 transition-all duration-300 cursor-pointer group"
    >
      {/* Icon */}
      <div className={`flex-shrink-0 ${colorClass}`}>
        <IconComponent className="w-5 h-5" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary group-hover:text-white transition-colors">
          {event.message}
        </p>
        <p className="text-xs text-text-secondary mt-1">
          {event.timeAgo}
        </p>
      </div>

      {/* Status Indicator */}
      <div className={`flex-shrink-0 w-2 h-2 rounded-full ${
        event.type === 'success' ? 'bg-secondary' :
        event.type === 'warning' ? 'bg-accent' :
        'bg-error'
      } ${event.type === 'error' ? 'animate-pulse' : ''}`} />
    </motion.div>
  );
};

export default EventItem;
