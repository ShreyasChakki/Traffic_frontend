import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * LineChart Component
 * CSS-based line chart for hourly traffic data
 */
const LineChart = ({ data, title }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const maxValue = Math.max(...data.map(d => d.count));
  const chartHeight = 250;
  const chartWidth = 100; // percentage

  // Calculate SVG path for line
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (d.count / maxValue) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-6">{title}</h3>
      
      <div className="relative" style={{ height: `${chartHeight}px` }}>
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-text-secondary">
          {[maxValue, Math.round(maxValue * 0.75), Math.round(maxValue * 0.5), Math.round(maxValue * 0.25), 0].map((val, i) => (
            <span key={i}>{val}</span>
          ))}
        </div>

        {/* Chart area */}
        <div className="absolute left-14 right-0 top-0 bottom-8">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="rgba(148, 163, 184, 0.1)"
                strokeWidth="0.5"
              />
            ))}

            {/* Gradient fill */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2C7BE5" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#2C7BE5" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Area under line */}
            <motion.polygon
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              points={`0,100 ${points} 100,100`}
              fill="url(#lineGradient)"
            />

            {/* Line */}
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
              points={points}
              fill="none"
              stroke="#2C7BE5"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {data.map((d, i) => {
              const x = (i / (data.length - 1)) * 100;
              const y = 100 - (d.count / maxValue) * 100;
              
              return (
                <motion.circle
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                  cx={x}
                  cy={y}
                  r="1"
                  fill="#2C7BE5"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ transformOrigin: `${x}% ${y}%` }}
                />
              );
            })}
          </svg>

          {/* Tooltip */}
          {hoveredPoint !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bg-card border border-primary/30 rounded-lg px-3 py-2 shadow-xl pointer-events-none"
              style={{
                left: `${(hoveredPoint / (data.length - 1)) * 100}%`,
                top: `${100 - (data[hoveredPoint].count / maxValue) * 100}%`,
                transform: 'translate(-50%, -100%)',
                marginTop: '-10px'
              }}
            >
              <p className="text-xs font-semibold text-primary">{data[hoveredPoint].count} vehicles</p>
              <p className="text-xs text-text-secondary">{data[hoveredPoint].label}</p>
            </motion.div>
          )}
        </div>

        {/* X-axis labels */}
        <div className="absolute left-14 right-0 bottom-0 flex justify-between text-xs text-text-secondary">
          {data.filter((_, i) => i % 4 === 0).map((d, i) => (
            <span key={i}>{d.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LineChart;
