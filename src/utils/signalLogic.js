/**
 * Signal Logic Utilities
 * Functions for traffic signal state management and timing
 */

/**
 * Get intersections list
 * @returns {array} Array of intersection objects
 */
export const getIntersections = () => {
  return [
    { id: 1, name: 'MG Road Junction' },
    { id: 2, name: 'Brigade Road Cross' },
    { id: 3, name: 'Residency Road' },
    { id: 4, name: 'Cubbon Park Signal' },
    { id: 5, name: 'Indiranagar 100ft' },
    { id: 6, name: 'Koramangala Junction' },
    { id: 7, name: 'Whitefield Main' },
    { id: 8, name: 'Silk Board' }
  ];
};

/**
 * Get signal color class
 * @param {string} color - Signal color (red/yellow/green)
 * @returns {string} Tailwind classes
 */
export const getSignalColorClass = (color) => {
  const colors = {
    red: 'bg-error shadow-[0_0_30px_rgba(220,53,69,0.8)]',
    yellow: 'bg-accent shadow-[0_0_30px_rgba(255,193,7,0.8)]',
    green: 'bg-secondary shadow-[0_0_30px_rgba(40,167,69,0.8)]'
  };
  return colors[color] || 'bg-text-secondary';
};

/**
 * Get next signal in cycle
 * @param {string} current - Current signal color
 * @returns {string} Next signal color
 */
export const getNextSignal = (current) => {
  const cycle = { green: 'yellow', yellow: 'red', red: 'green' };
  return cycle[current] || 'green';
};

/**
 * Get default signal duration
 * @param {string} color - Signal color
 * @returns {number} Duration in seconds
 */
export const getDefaultDuration = (color) => {
  const durations = { green: 60, yellow: 5, red: 45 };
  return durations[color] || 60;
};

/**
 * Generate activity log entry
 * @param {string} action - Action description
 * @param {string} user - User/System identifier
 * @returns {object} Log entry object
 */
export const createLogEntry = (action, user = 'System') => {
  return {
    id: Date.now() + Math.random(),
    timestamp: new Date(),
    action,
    user,
    icon: action.includes('Green') ? 'CheckCircle' : 
          action.includes('Red') ? 'XCircle' : 
          action.includes('Yellow') ? 'AlertCircle' : 'Activity'
  };
};

/**
 * Format time for display
 * @param {Date} date - Date object
 * @returns {string} Formatted time
 */
export const formatTime = (date) => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

/**
 * Generate random vehicle count
 * @returns {object} Vehicle counts for all directions
 */
export const generateVehicleCounts = () => {
  return {
    north: Math.floor(Math.random() * 20) + 5,
    south: Math.floor(Math.random() * 20) + 5,
    east: Math.floor(Math.random() * 20) + 5,
    west: Math.floor(Math.random() * 20) + 5
  };
};

/**
 * Update vehicle count based on signal
 * @param {number} current - Current count
 * @param {string} signal - Signal color
 * @returns {number} Updated count
 */
export const updateVehicleCount = (current, signal) => {
  if (signal === 'green') {
    return Math.max(0, current - Math.floor(Math.random() * 5));
  } else if (signal === 'red') {
    return current + Math.floor(Math.random() * 3);
  }
  return current;
};

/**
 * Generate schedule data for 24 hours
 * @returns {array} Schedule entries
 */
export const generateSchedule = () => {
  const schedule = [];
  for (let hour = 0; hour < 24; hour++) {
    schedule.push({
      hour,
      mode: hour >= 6 && hour <= 22 ? 'adaptive' : 'night',
      label: `${hour}:00`
    });
  }
  return schedule;
};
