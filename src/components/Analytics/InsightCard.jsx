import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, Calendar, CheckCircle, Lightbulb } from 'lucide-react';

/**
 * InsightCard Component
 * Displays an AI-generated insight
 */
const InsightCard = ({ insight, index }) => {
  const iconMap = {
    TrendingUp,
    AlertCircle,
    Calendar,
    CheckCircle,
    Lightbulb
  };

  const Icon = iconMap[insight.icon] || Lightbulb;

  const typeColors = {
    info: 'text-primary',
    warning: 'text-accent',
    success: 'text-secondary'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, x: -4 }}
      className="glass-light rounded-lg p-4 border border-text-secondary/10 hover:border-primary/30 transition-all duration-300"
    >
      <div className="flex items-start space-x-3">
        <div className={`flex-shrink-0 ${typeColors[insight.type]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-primary mb-2">{insight.message}</p>
          <p className="text-xs text-text-secondary">{insight.timestamp}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default InsightCard;
