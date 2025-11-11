import { motion } from 'framer-motion';
import { Clock, Edit } from 'lucide-react';

/**
 * ScheduleTimeline Component
 * 24-hour schedule visualization
 */
const ScheduleTimeline = ({ schedule }) => {
  const currentHour = new Date().getHours();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass rounded-xl p-6 border border-text-secondary/10"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Signal Schedule (24h)</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg font-medium transition-colors"
        >
          <Edit className="w-4 h-4" />
          <span>Edit</span>
        </motion.button>
      </div>

      <div className="relative overflow-x-auto pb-4">
        <div className="flex space-x-2 min-w-max">
          {schedule.map((slot, index) => (
            <motion.div
              key={slot.hour}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              className="relative flex-shrink-0"
            >
              {/* Time slot */}
              <div className={`w-12 h-24 rounded-lg ${
                slot.mode === 'adaptive' ? 'bg-secondary/20' : 'bg-primary/20'
              } ${currentHour === slot.hour ? 'ring-2 ring-accent' : ''} transition-all duration-300`}>
                {currentHour === slot.hour && (
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-accent rounded-full"
                  />
                )}
              </div>

              {/* Hour label */}
              <p className={`text-xs text-center mt-2 ${
                currentHour === slot.hour ? 'text-accent font-semibold' : 'text-text-secondary'
              }`}>
                {slot.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Current time indicator line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-0 bottom-8 w-0.5 bg-accent"
          style={{ left: `${(currentHour / 24) * 100}%` }}
        />
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 pt-4 border-t border-text-secondary/10">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-secondary/20" />
          <span className="text-xs text-text-secondary">Adaptive Mode</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-primary/20" />
          <span className="text-xs text-text-secondary">Night Mode</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ScheduleTimeline;
