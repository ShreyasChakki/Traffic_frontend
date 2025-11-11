/**
 * Dashboard Helper Utilities
 * Functions for counter animations, data generation, and formatting
 */

/**
 * Animate counter from start to end value
 * @param {number} start - Starting value
 * @param {number} end - Ending value
 * @param {number} duration - Animation duration in ms
 * @param {function} onUpdate - Callback with current value
 */
export const animateCounter = (start, end, duration, onUpdate) => {
  const startTime = Date.now();
  const difference = end - start;

  const step = () => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (ease-out)
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + difference * easeOut);
    
    onUpdate(current);
    
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  
  requestAnimationFrame(step);
};

/**
 * Generate random traffic events
 * @returns {object} Event object
 */
export const generateRandomEvent = () => {
  const eventTypes = [
    { type: 'success', icon: 'CheckCircle', messages: [
      'Signal sync completed at Park Street',
      'Traffic flow optimized at MG Road',
      'System health check passed',
      'Emergency vehicle cleared intersection',
      'Peak hour schedule activated'
    ]},
    { type: 'warning', icon: 'AlertCircle', messages: [
      'High traffic detected at Brigade Road',
      'Signal timing adjusted at Residency Road',
      'Maintenance scheduled for tomorrow',
      'Weather alert: Heavy rain expected'
    ]},
    { type: 'error', icon: 'AlertTriangle', messages: [
      'Sensor malfunction at Cubbon Park',
      'Emergency override activated',
      'Traffic jam reported at Silk Board'
    ]}
  ];

  const randomType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
  const randomMessage = randomType.messages[Math.floor(Math.random() * randomType.messages.length)];
  
  return {
    id: Date.now() + Math.random(),
    type: randomType.type,
    icon: randomType.icon,
    message: randomMessage,
    timestamp: new Date(),
    timeAgo: 'Just now'
  };
};

/**
 * Calculate time ago from timestamp
 * @param {Date} timestamp - Event timestamp
 * @returns {string} Time ago string
 */
export const getTimeAgo = (timestamp) => {
  const seconds = Math.floor((new Date() - timestamp) / 1000);
  
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

/**
 * Generate random intersection data
 * @returns {array} Array of intersection objects
 */
export const generateIntersections = () => {
  const names = [
    'MG Road Junction',
    'Brigade Road Cross',
    'Residency Road',
    'Cubbon Park Signal'
  ];
  
  const statuses = ['green', 'yellow', 'red'];
  
  return names.map((name, index) => ({
    id: index + 1,
    name,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    vehicles: Math.floor(Math.random() * 50) + 20,
    position: {
      top: `${20 + Math.random() * 60}%`,
      left: `${20 + Math.random() * 60}%`
    }
  }));
};

/**
 * Generate chart data for last 7 days
 * @returns {array} Array of day objects with efficiency
 */
export const generateChartData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return days.map(day => ({
    day,
    efficiency: Math.floor(Math.random() * 30) + 70 // 70-100%
  }));
};

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * Get status color class
 * @param {string} status - Status type (green/yellow/red)
 * @returns {string} Tailwind color class
 */
export const getStatusColor = (status) => {
  const colors = {
    green: 'bg-secondary',
    yellow: 'bg-accent',
    red: 'bg-error'
  };
  return colors[status] || 'bg-text-secondary';
};

/**
 * Get event type color
 * @param {string} type - Event type (success/warning/error)
 * @returns {string} Tailwind color class
 */
export const getEventColor = (type) => {
  const colors = {
    success: 'text-secondary',
    warning: 'text-accent',
    error: 'text-error'
  };
  return colors[type] || 'text-text-secondary';
};
