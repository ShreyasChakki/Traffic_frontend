/**
 * Analytics Data Generators
 * Mock data for analytics visualizations
 */

/**
 * Generate hourly traffic data for 24 hours
 * @returns {array} Array of hour objects with vehicle counts
 */
export const generateHourlyData = () => {
  const hours = [];
  for (let i = 0; i < 24; i++) {
    // Simulate peak hours (7-9 AM and 5-7 PM)
    let baseCount = 1000;
    if ((i >= 7 && i <= 9) || (i >= 17 && i <= 19)) {
      baseCount = 3000;
    } else if (i >= 10 && i <= 16) {
      baseCount = 2000;
    } else if (i >= 0 && i <= 5) {
      baseCount = 300;
    }
    
    const variance = Math.random() * 500 - 250;
    hours.push({
      hour: i,
      count: Math.round(baseCount + variance),
      label: `${i}:00`
    });
  }
  return hours;
};

/**
 * Generate heatmap data (7 days × 24 hours)
 * @returns {array} 2D array of congestion levels
 */
export const generateHeatmapData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [];
  
  days.forEach((day, dayIndex) => {
    const dayData = [];
    for (let hour = 0; hour < 24; hour++) {
      // Higher congestion during weekdays and peak hours
      let level = 'low';
      const isWeekday = dayIndex < 5;
      const isPeakHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
      
      if (isWeekday && isPeakHour) {
        level = Math.random() > 0.3 ? 'high' : 'medium';
      } else if (isWeekday || isPeakHour) {
        level = Math.random() > 0.5 ? 'medium' : 'low';
      } else {
        level = Math.random() > 0.7 ? 'medium' : 'low';
      }
      
      dayData.push({ day, hour, level });
    }
    data.push(dayData);
  });
  
  return data;
};

/**
 * Generate intersection performance data
 * @returns {array} Array of intersection objects
 */
export const generateIntersectionPerformance = () => {
  return [
    { name: 'MG Road Junction', efficiency: 92, trend: 'up' },
    { name: 'Brigade Road Cross', efficiency: 78, trend: 'down' },
    { name: 'Silk Board', efficiency: 45, trend: 'down' },
    { name: 'Whitefield Main', efficiency: 88, trend: 'up' },
    { name: 'Koramangala Junction', efficiency: 65, trend: 'up' },
    { name: 'Marathahalli Bridge', efficiency: 72, trend: 'down' }
  ];
};

/**
 * Generate comparison table data
 * @returns {array} Array of intersection comparison data
 */
export const generateComparisonData = () => {
  return [
    { name: 'MG Road Junction', waitTime: 32, vehicles: 1245, efficiency: 92, trend: 'up' },
    { name: 'Brigade Road Cross', waitTime: 48, vehicles: 1580, efficiency: 78, trend: 'down' },
    { name: 'Silk Board', waitTime: 95, vehicles: 2340, efficiency: 45, trend: 'down' },
    { name: 'Whitefield Main', waitTime: 38, vehicles: 1120, efficiency: 88, trend: 'up' },
    { name: 'Koramangala Junction', waitTime: 62, vehicles: 1890, efficiency: 65, trend: 'up' },
    { name: 'Marathahalli Bridge', waitTime: 55, vehicles: 1650, efficiency: 72, trend: 'down' }
  ];
};

/**
 * Generate AI insights
 * @returns {array} Array of insight objects
 */
export const generateInsights = () => {
  return [
    {
      id: 1,
      icon: 'TrendingUp',
      message: 'Traffic increased 12% this week compared to last week',
      timestamp: '2 hours ago',
      type: 'info'
    },
    {
      id: 2,
      icon: 'AlertCircle',
      message: 'MG Road has longest average wait times during peak hours',
      timestamp: '5 hours ago',
      type: 'warning'
    },
    {
      id: 3,
      icon: 'Calendar',
      message: 'Friday evenings show 35% higher congestion than other days',
      timestamp: '1 day ago',
      type: 'info'
    },
    {
      id: 4,
      icon: 'CheckCircle',
      message: 'Signal synchronization improved overall efficiency by 8%',
      timestamp: '2 days ago',
      type: 'success'
    }
  ];
};

/**
 * Get congestion level color
 * @param {string} level - Congestion level (low/medium/high)
 * @returns {string} Tailwind color class
 */
export const getCongestionColor = (level) => {
  const colors = {
    low: 'bg-secondary',
    medium: 'bg-accent',
    high: 'bg-error'
  };
  return colors[level] || 'bg-text-secondary';
};

/**
 * Get efficiency color
 * @param {number} efficiency - Efficiency percentage
 * @returns {string} Tailwind color class
 */
export const getEfficiencyColor = (efficiency) => {
  if (efficiency >= 80) return 'bg-secondary';
  if (efficiency >= 60) return 'bg-accent';
  return 'bg-error';
};

/**
 * Format time for display
 * @param {number} hour - Hour (0-23)
 * @returns {string} Formatted time
 */
export const formatHour = (hour) => {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
};
