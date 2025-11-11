import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * SimpleBarChart Component
 * Displays a simple animated bar chart using CSS
 */
const SimpleBarChart = ({ data, title }) => {
  const [hoveredBar, setHoveredBar] = useState(null);

  // Find max value for scaling
  const maxValue = Math.max(...data.map(d => d.efficiency));

  // Color gradient for bars
  const getBarColor = (efficiency) => {
    if (efficiency >= 90) return 'bg-gradient-to-t from-secondary to-secondary/70';
    if (efficiency >= 75) return 'bg-gradient-to-t from-primary to-primary/70';
    return 'bg-gradient-to-t from-accent to-accent/70';
  };

  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-6">{title}</h3>
      
      <div className="relative h-64">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[100, 75, 50, 25, 0].map((value) => (
            <div key={value} className="flex items-center">
              <span className="text-xs text-text-secondary w-8">{value}%</span>
              <div className="flex-1 h-px bg-text-secondary/10 ml-2" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="absolute inset-0 flex items-end justify-around pt-8 pl-10">
          {data.map((item, index) => {
            const heightPercent = (item.efficiency / maxValue) * 100;
            
            return (
              <div
                key={item.day}
                className="flex flex-col items-center flex-1 mx-1"
                onMouseEnter={() => setHoveredBar(index)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Tooltip */}
                {hoveredBar === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-8 bg-card border border-primary/30 px-3 py-1 rounded-lg shadow-lg"
                  >
                    <span className="text-sm font-semibold text-primary">
                      {item.efficiency}%
                    </span>
                  </motion.div>
                )}

                {/* Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => console.log(`${item.day}: ${item.efficiency}%`)}
                  className={`w-full rounded-t-lg cursor-pointer transition-all duration-300 ${getBarColor(item.efficiency)} hover:shadow-[0_0_20px_rgba(44,123,229,0.5)]`}
                  style={{ minHeight: '4px' }}
                />

                {/* Day label */}
                <span className="text-xs text-text-secondary mt-2 font-medium">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SimpleBarChart;
