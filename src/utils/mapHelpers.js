/**
 * Map Helper Utilities
 * Functions for map calculations, status logic, and data generation
 */

/**
 * Generate intersection data with positions
 * @returns {array} Array of intersection objects
 */
export const generateIntersections = () => {
  return [
    { id: 1, name: 'MG Road Junction', position: { top: '20%', left: '30%' }, vehicles: 25, signalState: 'green' },
    { id: 2, name: 'Brigade Road Cross', position: { top: '35%', left: '60%' }, vehicles: 45, signalState: 'yellow' },
    { id: 3, name: 'Residency Road', position: { top: '50%', left: '40%' }, vehicles: 70, signalState: 'red' },
    { id: 4, name: 'Cubbon Park Signal', position: { top: '65%', left: '25%' }, vehicles: 20, signalState: 'green' },
    { id: 5, name: 'Indiranagar 100ft', position: { top: '25%', left: '75%' }, vehicles: 55, signalState: 'yellow' },
    { id: 6, name: 'Koramangala Junction', position: { top: '75%', left: '70%' }, vehicles: 80, signalState: 'red' },
    { id: 7, name: 'Whitefield Main', position: { top: '40%', left: '85%' }, vehicles: 35, signalState: 'green' },
    { id: 8, name: 'Silk Board', position: { top: '85%', left: '50%' }, vehicles: 90, signalState: 'red' },
    { id: 9, name: 'Marathahalli Bridge', position: { top: '60%', left: '80%' }, vehicles: 40, signalState: 'yellow' },
    { id: 10, name: 'Jayanagar 4th Block', position: { top: '80%', left: '20%' }, vehicles: 28, signalState: 'green' }
  ];
};

/**
 * Get status based on vehicle count
 * @param {number} vehicles - Number of vehicles
 * @returns {string} Status (green/yellow/red)
 */
export const getStatusFromVehicles = (vehicles) => {
  if (vehicles < 30) return 'green';
  if (vehicles < 60) return 'yellow';
  return 'red';
};

/**
 * Get status color class
 * @param {string} status - Status (green/yellow/red)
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
 * Get status label
 * @param {string} status - Status (green/yellow/red)
 * @returns {string} Human-readable label
 */
export const getStatusLabel = (status) => {
  const labels = {
    green: 'Smooth Flow',
    yellow: 'Moderate',
    red: 'Congested'
  };
  return labels[status] || 'Unknown';
};

/**
 * Calculate wait time based on vehicles and signal state
 * @param {number} vehicles - Number of vehicles
 * @param {string} signalState - Current signal state
 * @returns {number} Wait time in seconds
 */
export const calculateWaitTime = (vehicles, signalState) => {
  const baseTime = vehicles * 0.5; // 0.5 seconds per vehicle
  const signalMultiplier = signalState === 'red' ? 1.5 : signalState === 'yellow' ? 1.2 : 1;
  return Math.round(baseTime * signalMultiplier);
};

/**
 * Update intersection vehicles randomly
 * @param {number} current - Current vehicle count
 * @returns {number} Updated vehicle count
 */
export const updateVehicleCount = (current) => {
  const change = Math.floor(Math.random() * 20) - 10; // -10 to +10
  return Math.max(0, Math.min(100, current + change));
};

/**
 * Cycle signal state
 * @param {string} current - Current signal state
 * @returns {string} Next signal state
 */
export const cycleSignalState = (current) => {
  const cycle = { green: 'yellow', yellow: 'red', red: 'green' };
  return cycle[current] || 'green';
};

/**
 * Get signal state color
 * @param {string} state - Signal state
 * @returns {string} Color class
 */
export const getSignalColor = (state) => {
  const colors = {
    green: 'text-secondary',
    yellow: 'text-accent',
    red: 'text-error'
  };
  return colors[state] || 'text-text-secondary';
};

/**
 * Format time ago
 * @param {Date} date - Date to format
 * @returns {string} Time ago string
 */
export const formatTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - date) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
};

/**
 * Generate traffic dots for animation
 * @returns {array} Array of dot objects
 */
export const generateTrafficDots = () => {
  const dots = [];
  const types = ['car', 'bus', 'bike'];
  const colors = {
    car: 'bg-primary',
    bus: 'bg-accent',
    bike: 'bg-secondary'
  };
  
  for (let i = 0; i < 20; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    dots.push({
      id: i,
      type,
      color: colors[type],
      startX: Math.random() * 100,
      startY: Math.random() * 100,
      direction: Math.random() > 0.5 ? 'horizontal' : 'vertical',
      speed: Math.random() * 10 + 5 // 5-15 seconds
    });
  }
  
  return dots;
};

/**
 * Filter intersections by status
 * @param {array} intersections - All intersections
 * @param {string} filter - Filter type
 * @returns {array} Filtered intersections
 */
export const filterIntersections = (intersections, filter) => {
  if (filter === 'all') return intersections;
  if (filter === 'congested') {
    return intersections.filter(i => getStatusFromVehicles(i.vehicles) === 'red');
  }
  return intersections;
};

/**
 * Search intersections by name
 * @param {array} intersections - All intersections
 * @param {string} query - Search query
 * @returns {array} Matching intersections
 */
export const searchIntersections = (intersections, query) => {
  if (!query) return intersections;
  const lowerQuery = query.toLowerCase();
  return intersections.filter(i => 
    i.name.toLowerCase().includes(lowerQuery)
  );
};
