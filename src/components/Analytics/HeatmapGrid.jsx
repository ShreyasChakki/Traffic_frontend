import { useState } from 'react';
import { motion } from 'framer-motion';
import { getCongestionColor } from '../../utils/analyticsData';

/**
 * HeatmapGrid Component
 * 7x24 grid showing congestion levels
 */
const HeatmapGrid = ({ data, title }) => {
  const [hoveredCell, setHoveredCell] = useState(null);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
      
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Day labels */}
          <div className="flex mb-2">
            <div className="w-12"></div>
            {Array.from({ length: 24 }, (_, i) => (
              <div key={i} className="flex-1 text-center text-xs text-text-secondary">
                {i % 4 === 0 ? i : ''}
              </div>
            ))}
          </div>

          {/* Grid */}
          {data.map((dayData, dayIndex) => (
            <div key={dayIndex} className="flex items-center mb-1">
              {/* Day label */}
              <div className="w-12 text-xs font-medium text-text-secondary">
                {days[dayIndex]}
              </div>

              {/* Hour cells */}
              {dayData.map((cell, hourIndex) => {
                const cellKey = `${dayIndex}-${hourIndex}`;
                const isHovered = hoveredCell === cellKey;
                
                return (
                  <motion.div
                    key={hourIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: Math.random() * 0.5 
                    }}
                    onMouseEnter={() => setHoveredCell(cellKey)}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`flex-1 aspect-square ${getCongestionColor(cell.level)} ${
                      isHovered ? 'ring-2 ring-white ring-opacity-50' : ''
                    } transition-all duration-200 cursor-pointer relative group`}
                    style={{ margin: '1px' }}
                  >
                    {/* Tooltip */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-card border border-primary/30 rounded-lg px-3 py-2 shadow-xl whitespace-nowrap z-10"
                      >
                        <p className="text-xs font-semibold text-text-primary">
                          {cell.day} {cell.hour}:00
                        </p>
                        <p className="text-xs text-text-secondary capitalize">{cell.level} congestion</p>
                        {/* Arrow pointing up */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-[-1px]">
                          <div className="w-2 h-2 bg-card border-l border-t border-primary/30 transform rotate-45" />
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-text-secondary/10">
            {[
              { level: 'low', label: 'Low' },
              { level: 'medium', label: 'Medium' },
              { level: 'high', label: 'High' }
            ].map((item) => (
              <div key={item.level} className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded ${getCongestionColor(item.level)}`} />
                <span className="text-xs text-text-secondary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatmapGrid;
