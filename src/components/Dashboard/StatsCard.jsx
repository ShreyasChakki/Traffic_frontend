import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { animateCounter } from '../../utils/dashboardHelpers';

/**
 * StatsCard Component
 * Displays animated statistics with icon, value, label, and optional trend
 */
const StatsCard = ({
  icon: Icon,
  value,
  label,
  trend,
  color = 'primary',
  delay = 0,
  pulse = false,
  onClick
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animate counter on value change
  useEffect(() => {
    if (!isAnimating) {
      setIsAnimating(true);
      const numericValue = typeof value === 'string' ? parseInt(value) : value;
      animateCounter(0, numericValue, 1500, setDisplayValue);
      setTimeout(() => setIsAnimating(false), 1500);
    }
  }, [value]);

  // Color mappings
  const colorClasses = {
    primary: {
      glow: 'shadow-[0_0_20px_rgba(44,123,229,0.3)]',
      bg: 'bg-primary/10',
      text: 'text-primary',
      border: 'border-primary/30'
    },
    secondary: {
      glow: 'shadow-[0_0_20px_rgba(40,167,69,0.3)]',
      bg: 'bg-secondary/10',
      text: 'text-secondary',
      border: 'border-secondary/30'
    },
    accent: {
      glow: 'shadow-[0_0_20px_rgba(255,193,7,0.3)]',
      bg: 'bg-accent/10',
      text: 'text-accent',
      border: 'border-accent/30'
    },
    error: {
      glow: 'shadow-[0_0_20px_rgba(220,53,69,0.3)]',
      bg: 'bg-error/10',
      text: 'text-error',
      border: 'border-error/30'
    }
  };

  const colors = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={onClick}
      className={`glass rounded-xl p-6 border ${colors.border} ${colors.glow} transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      } ${pulse ? 'animate-pulse' : ''}`}
    >
      {/* Icon and Trend */}
      <div className="flex items-start justify-between mb-4">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
          className={`p-3 rounded-lg ${colors.bg}`}
        >
          <Icon className={`w-6 h-6 ${colors.text}`} />
        </motion.div>

        {trend && (
          <div className={`flex items-center space-x-1 text-sm font-semibold ${
            trend.value > 0 ? 'text-secondary' : 'text-error'
          }`}>
            {trend.value > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        <motion.p
          key={displayValue}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl font-bold text-text-primary tabular-nums"
        >
          {typeof value === 'string' && value.includes('s') 
            ? `${displayValue}s` 
            : displayValue.toLocaleString()}
        </motion.p>
      </div>

      {/* Label */}
      <p className="text-sm text-text-secondary">{label}</p>
    </motion.div>
  );
};

export default StatsCard;
