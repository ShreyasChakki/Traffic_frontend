import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { getSignalColorClass } from '../../utils/signalLogic';

/**
 * IntersectionPreview Component
 * Visual representation of intersection with traffic lights
 */
const IntersectionPreview = ({ signal, vehicleCounts }) => {
  const directions = [
    { name: 'North', count: vehicleCounts.north, icon: ArrowUp, position: 'top' },
    { name: 'South', count: vehicleCounts.south, icon: ArrowDown, position: 'bottom' },
    { name: 'East', count: vehicleCounts.east, icon: ArrowRight, position: 'right' },
    { name: 'West', count: vehicleCounts.west, icon: ArrowLeft, position: 'left' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass rounded-xl p-6 border border-text-secondary/10"
    >
      <h3 className="text-lg font-semibold text-text-primary mb-6">Live Preview</h3>

      {/* Intersection Diagram */}
      <div className="relative w-full aspect-square max-w-md mx-auto mb-6">
        {/* Road Background */}
        <div className="absolute inset-0 bg-card/30 rounded-lg overflow-hidden">
          {/* Horizontal Road */}
          <div className="absolute top-1/2 left-0 right-0 h-1/3 bg-text-secondary/20 transform -translate-y-1/2">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-accent/30 transform -translate-y-1/2" style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,193,7,0.3) 20px, rgba(255,193,7,0.3) 40px)' }} />
          </div>
          
          {/* Vertical Road */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1/3 bg-text-secondary/20 transform -translate-x-1/2">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-accent/30 transform -translate-x-1/2" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,193,7,0.3) 20px, rgba(255,193,7,0.3) 40px)' }} />
          </div>

          {/* Center Intersection */}
          <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 transform -translate-x-1/2 -translate-y-1/2 bg-text-secondary/30" />
        </div>

        {/* Traffic Lights */}
        {/* Top (North) */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-6 h-6 rounded-full ${getSignalColorClass(signal)}`}
          />
        </div>

        {/* Right (East) */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <motion.div
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-6 h-6 rounded-full ${getSignalColorClass(signal)}`}
          />
        </div>

        {/* Bottom (South) */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-6 h-6 rounded-full ${getSignalColorClass(signal)}`}
          />
        </div>

        {/* Left (West) */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <motion.div
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-6 h-6 rounded-full ${getSignalColorClass(signal)}`}
          />
        </div>

        {/* Animated Vehicles */}
        {signal === 'green' && (
          <>
            {/* Vehicle moving horizontally */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-0 w-8 h-4 bg-primary rounded transform -translate-y-1/2"
            />
            
            {/* Vehicle moving vertically */}
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: 1.5 }}
              className="absolute left-1/2 top-0 w-4 h-8 bg-secondary rounded transform -translate-x-1/2"
            />
          </>
        )}
      </div>

      {/* Vehicle Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {directions.map((dir, index) => (
          <motion.div
            key={dir.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="glass-light rounded-lg p-3 text-center"
          >
            <div className="flex items-center justify-center mb-2">
              <dir.icon className="w-5 h-5 text-primary" />
            </div>
            <motion.p
              key={dir.count}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold text-text-primary"
            >
              {dir.count}
            </motion.p>
            <p className="text-xs text-text-secondary">{dir.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default IntersectionPreview;
