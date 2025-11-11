import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Circle } from 'lucide-react';

/**
 * Legend Component
 * Shows map legend with status indicators
 */
const Legend = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const legendItems = [
    { color: 'bg-secondary', label: 'Smooth Flow', description: '< 30 vehicles' },
    { color: 'bg-accent', label: 'Moderate', description: '30-60 vehicles' },
    { color: 'bg-error', label: 'Congested', description: '> 60 vehicles' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed top-20 right-6 z-40 w-64"
    >
      <div className="glass rounded-xl border border-text-secondary/10 shadow-xl overflow-hidden">
        {/* Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 hover:bg-card/30 transition-colors"
        >
          <h3 className="text-sm font-semibold text-text-primary">Map Legend</h3>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4 text-text-secondary" />
          </motion.div>
        </button>

        {/* Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-text-secondary/10"
            >
              <div className="p-4 space-y-3">
                {legendItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full ${item.color}`} />
                      {item.color === 'bg-error' && (
                        <motion.div
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0, 0.5]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity
                          }}
                          className="absolute inset-0 rounded-full bg-error"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">{item.label}</p>
                      <p className="text-xs text-text-secondary">{item.description}</p>
                    </div>
                  </motion.div>
                ))}

                {/* Additional Info */}
                <div className="pt-3 border-t border-text-secondary/10">
                  <p className="text-xs text-text-secondary">
                    <span className="font-semibold">Tip:</span> Click markers for details
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Legend;
