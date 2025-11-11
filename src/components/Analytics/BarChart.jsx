import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { getEfficiencyColor } from '../../utils/analyticsData';

/**
 * BarChart Component
 * Horizontal bar chart for intersection performance
 */
const BarChart = ({ data, title }) => {
  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-6">{title}</h3>
      
      <div className="space-y-4">
        {data.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
          >
            {/* Intersection name and trend */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary group-hover:text-white transition-colors">
                {item.name}
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-semibold text-text-primary">
                  {item.efficiency}%
                </span>
                {item.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-secondary" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-error" />
                )}
              </div>
            </div>

            {/* Bar container */}
            <div className="relative h-8 bg-card/50 rounded-lg overflow-hidden">
              {/* Animated bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.efficiency}%` }}
                transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                className={`absolute inset-y-0 left-0 ${getEfficiencyColor(item.efficiency)} rounded-lg`}
              />

              {/* Percentage label on bar */}
              <div className="absolute inset-0 flex items-center justify-end pr-3">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="text-xs font-bold text-white drop-shadow-lg"
                >
                  {item.efficiency}%
                </motion.span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
