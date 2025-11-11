import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, AlertTriangle, OctagonX, RotateCcw } from 'lucide-react';

/**
 * OverrideButtons Component
 * Manual signal override controls
 */
const OverrideButtons = ({ currentSignal, onOverride, onReset }) => {
  const [duration, setDuration] = useState(60);

  const buttons = [
    { 
      color: 'green', 
      label: 'Force Green', 
      icon: Car,
      bgClass: 'bg-secondary hover:bg-secondary/80',
      glowClass: 'shadow-[0_0_20px_rgba(40,167,69,0.5)]'
    },
    { 
      color: 'yellow', 
      label: 'Force Yellow', 
      icon: AlertTriangle,
      bgClass: 'bg-accent hover:bg-accent/80',
      glowClass: 'shadow-[0_0_20px_rgba(255,193,7,0.5)]'
    },
    { 
      color: 'red', 
      label: 'Force Red', 
      icon: OctagonX,
      bgClass: 'bg-error hover:bg-error/80',
      glowClass: 'shadow-[0_0_20px_rgba(220,53,69,0.5)]'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-xl p-6 border border-text-secondary/10"
    >
      <h3 className="text-lg font-semibold text-text-primary mb-4">Manual Override</h3>

      {/* Duration Input */}
      <div className="mb-6">
        <label className="block text-sm text-text-secondary mb-2">
          Override Duration
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            min="10"
            max="300"
            value={duration}
            onChange={(e) => setDuration(Math.max(10, Math.min(300, parseInt(e.target.value) || 60)))}
            className="flex-1 px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50 transition-colors"
          />
          <span className="text-text-secondary">seconds</span>
        </div>
      </div>

      {/* Override Buttons */}
      <div className="space-y-3 mb-6">
        {buttons.map((button, index) => (
          <motion.button
            key={button.color}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOverride(button.color, duration)}
            disabled={currentSignal === button.color}
            className={`w-full flex items-center justify-center space-x-3 px-6 py-4 ${button.bgClass} text-white rounded-lg font-semibold text-lg transition-all duration-300 ${button.glowClass} disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100`}
          >
            <button.icon className="w-6 h-6" />
            <span>{button.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Reset Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onReset}
        className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-card/50 hover:bg-card border border-text-secondary/20 text-text-primary rounded-lg font-medium transition-all duration-300"
      >
        <RotateCcw className="w-5 h-5" />
        <span>Reset to Auto</span>
      </motion.button>
    </motion.div>
  );
};

export default OverrideButtons;
