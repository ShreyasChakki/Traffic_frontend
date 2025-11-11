import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * MetricCard Component
 * Displays a key metric with icon and trend
 */
const MetricCard = ({ icon: Icon, label, value, trend, color = 'primary', delay = 0 }) => {
  const colorClasses = {
    primary: {
      glow: 'shadow-[0_0_20px_rgba(44,123,229,0.3)]',
      bg: 'bg-primary/10',
      text: 'text-primary'
    },
    secondary: {
      glow: 'shadow-[0_0_20px_rgba(40,167,69,0.3)]',
      bg: 'bg-secondary/10',
      text: 'text-secondary'
    },
    accent: {
      glow: 'shadow-[0_0_20px_rgba(255,193,7,0.3)]',
      bg: 'bg-accent/10',
      text: 'text-accent'
    },
    error: {
      glow: 'shadow-[0_0_20px_rgba(220,53,69,0.3)]',
      bg: 'bg-error/10',
      text: 'text-error'
    }
  };

  const colors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`glass rounded-xl p-6 border border-${color}/20 ${colors.glow} transition-all duration-300`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colors.bg}`}>
          <Icon className={`w-6 h-6 ${colors.text}`} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm font-semibold ${
            trend > 0 ? 'text-secondary' : 'text-error'
          }`}>
            {trend > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      <motion.p
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
        className="text-3xl font-bold text-text-primary mb-2"
      >
        {value}
      </motion.p>

      <p className="text-sm text-text-secondary">{label}</p>
    </motion.div>
  );
};

export default MetricCard;
