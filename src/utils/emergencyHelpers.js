/**
 * Emergency Management Utilities
 * Functions for alert management and route calculations
 */

/**
 * Generate mock emergency alerts
 * @returns {array} Array of alert objects
 */
export const generateMockAlerts = () => {
  return [
    {
      id: 1,
      type: 'ambulance',
      priority: 'high',
      location: 'MG Road Junction',
      description: 'Ambulance approaching from north',
      status: 'active',
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
      eta: 180,
      contactNumber: '+91 9876543210'
    },
    {
      id: 2,
      type: 'fire',
      priority: 'high',
      location: 'Brigade Road Cross',
      description: 'Fire truck en route to building fire',
      status: 'enroute',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      eta: 120,
      contactNumber: '+91 9876543211'
    },
    {
      id: 3,
      type: 'police',
      priority: 'medium',
      location: 'Silk Board',
      description: 'Police vehicle responding to accident',
      status: 'active',
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      eta: 240,
      contactNumber: '+91 9876543212'
    }
  ];
};

/**
 * Get priority color classes
 * @param {string} priority - Priority level
 * @returns {object} Color classes
 */
export const getPriorityColors = (priority) => {
  const colors = {
    high: {
      bg: 'bg-error/10',
      text: 'text-error',
      border: 'border-error/30',
      glow: 'shadow-[0_0_20px_rgba(220,53,69,0.3)]'
    },
    medium: {
      bg: 'bg-accent/10',
      text: 'text-accent',
      border: 'border-accent/30',
      glow: 'shadow-[0_0_20px_rgba(255,193,7,0.3)]'
    },
    low: {
      bg: 'bg-primary/10',
      text: 'text-primary',
      border: 'border-primary/30',
      glow: 'shadow-[0_0_20px_rgba(44,123,229,0.3)]'
    }
  };
  return colors[priority] || colors.low;
};

/**
 * Get alert type icon name
 * @param {string} type - Alert type
 * @returns {string} Icon name
 */
export const getAlertIcon = (type) => {
  const icons = {
    ambulance: 'Ambulance',
    fire: 'Flame',
    police: 'Shield',
    accident: 'AlertTriangle'
  };
  return icons[type] || 'AlertCircle';
};

/**
 * Format time ago
 * @param {Date} timestamp - Timestamp
 * @returns {string} Time ago string
 */
export const getTimeAgo = (timestamp) => {
  const seconds = Math.floor((new Date() - timestamp) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
};

/**
 * Format ETA
 * @param {number} seconds - ETA in seconds
 * @returns {string} Formatted ETA
 */
export const formatETA = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Get status badge color
 * @param {string} status - Alert status
 * @returns {string} Color class
 */
export const getStatusColor = (status) => {
  const colors = {
    active: 'bg-error text-white',
    enroute: 'bg-accent text-background',
    cleared: 'bg-secondary text-white'
  };
  return colors[status] || 'bg-text-secondary text-white';
};

/**
 * Generate alert history
 * @returns {array} Array of historical alerts
 */
export const generateAlertHistory = () => {
  const types = ['ambulance', 'fire', 'police', 'accident'];
  const locations = ['MG Road', 'Brigade Road', 'Silk Board', 'Whitefield', 'Koramangala'];
  const history = [];

  for (let i = 0; i < 20; i++) {
    history.push({
      id: 100 + i,
      type: types[Math.floor(Math.random() * types.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      responseTime: Math.floor(Math.random() * 10) + 2,
      status: 'cleared'
    });
  }

  return history.sort((a, b) => b.timestamp - a.timestamp);
};

/**
 * Calculate route path points
 * @param {string} location - Destination location
 * @returns {array} Array of path points
 */
export const calculateRoutePath = (location) => {
  // Simulate route calculation
  return [
    { x: 10, y: 50 },
    { x: 30, y: 40 },
    { x: 50, y: 50 },
    { x: 70, y: 45 },
    { x: 90, y: 50 }
  ];
};

/**
 * Get affected intersections
 * @param {string} location - Alert location
 * @returns {array} Array of intersection names
 */
export const getAffectedIntersections = (location) => {
  return [
    'MG Road Junction',
    'Brigade Road Cross',
    'Residency Road'
  ];
};
