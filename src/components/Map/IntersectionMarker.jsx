import { motion } from 'framer-motion';
import { getStatusFromVehicles, getStatusColor } from '../../utils/mapHelpers';

/**
 * IntersectionMarker Component
 * Displays a marker for each intersection on the map
 */
const IntersectionMarker = ({ intersection, index, onClick, isHighlighted }) => {
  const status = getStatusFromVehicles(intersection.vehicles);
  const colorClass = getStatusColor(status);
  const isPulsing = status === 'red';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: -50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: 'spring',
        bounce: 0.5
      }}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      style={{ top: intersection.position.top, left: intersection.position.left }}
      onClick={() => onClick(intersection)}
    >
      {/* Marker Circle */}
      <motion.div
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        className={`relative w-10 h-10 rounded-full ${colorClass} shadow-lg ${
          isPulsing ? 'animate-pulse' : ''
        } ${isHighlighted ? 'ring-4 ring-white ring-opacity-50' : ''}`}
      >
        {/* Inner circle */}
        <div className="absolute inset-2 rounded-full bg-white/30" />
        
        {/* Pulse ring for congested */}
        {isPulsing && (
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute inset-0 rounded-full bg-error"
          />
        )}
      </motion.div>

      {/* Hover Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-10">
        <div className="bg-card border border-primary/30 rounded-lg px-3 py-2 shadow-xl">
          <p className="text-sm font-semibold text-text-primary">{intersection.name}</p>
          <p className="text-xs text-text-secondary">{intersection.vehicles} vehicles</p>
        </div>
        {/* Arrow */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
          <div className="w-2 h-2 bg-card border-r border-b border-primary/30 transform rotate-45" />
        </div>
      </div>

      {/* Vehicle count badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.1 + 0.3 }}
        className="absolute -top-2 -right-2 bg-background border border-text-secondary/30 rounded-full w-6 h-6 flex items-center justify-center"
      >
        <span className="text-xs font-bold text-text-primary">{intersection.vehicles}</span>
      </motion.div>
    </motion.div>
  );
};

export default IntersectionMarker;
