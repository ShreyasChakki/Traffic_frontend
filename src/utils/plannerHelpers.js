/**
 * Planner Helper Utilities
 * Functions for route planning and traffic prediction
 */

/**
 * Get list of junctions
 * @returns {array} Array of junction objects
 */
export const getJunctions = () => {
  return [
    { id: 1, name: 'MG Road Junction' },
    { id: 2, name: 'Park Street Circle' },
    { id: 3, name: 'City Center Square' },
    { id: 4, name: 'Railway Station Hub' },
    { id: 5, name: 'Airport Road Crossing' },
    { id: 6, name: 'Mall Road Junction' },
    { id: 7, name: 'Hospital Intersection' },
    { id: 8, name: 'University Gate' },
    { id: 9, name: 'Industrial Area Exit' },
    { id: 10, name: 'Riverside Bridge' }
  ];
};

/**
 * Generate congestion pattern for 24 hours
 * @param {boolean} isWeekend - Whether it's a weekend
 * @returns {array} Hourly congestion data
 */
export const generateCongestionPattern = (isWeekend = false) => {
  const pattern = [];
  for (let hour = 0; hour < 24; hour++) {
    let congestion = 20; // Base congestion
    
    // Morning rush (7-10 AM)
    if (hour >= 7 && hour <= 9) {
      congestion = 80 + Math.random() * 15;
    }
    // Lunch time (12-2 PM)
    else if (hour >= 12 && hour <= 14) {
      congestion = 50 + Math.random() * 10;
    }
    // Evening rush (5-8 PM)
    else if (hour >= 17 && hour <= 20) {
      congestion = 85 + Math.random() * 15;
    }
    // Night (10 PM - 5 AM)
    else if (hour >= 22 || hour <= 5) {
      congestion = 10 + Math.random() * 10;
    }
    // Regular hours
    else {
      congestion = 30 + Math.random() * 20;
    }
    
    // Weekend reduction
    if (isWeekend) {
      congestion *= 0.8;
    }
    
    pattern.push({
      hour,
      congestion: Math.min(100, Math.max(0, congestion)),
      label: `${hour}:00`
    });
  }
  return pattern;
};

/**
 * Calculate travel time based on distance and congestion
 * @param {number} distance - Distance in km
 * @param {number} congestion - Congestion level (0-100)
 * @returns {number} Travel time in minutes
 */
export const calculateTravelTime = (distance, congestion) => {
  const baseTime = distance * 2; // 2 mins per km
  let delay = 0;
  
  if (congestion < 30) {
    delay = 0;
  } else if (congestion < 60) {
    delay = 5;
  } else {
    delay = 15;
  }
  
  const signalStops = Math.floor(Math.random() * 3) + 1;
  const signalDelay = signalStops * 1.5;
  
  return Math.round(baseTime + delay + signalDelay);
};

/**
 * Find optimal departure time
 * @param {string} arrivalTime - Desired arrival time (HH:MM)
 * @param {number} travelTime - Estimated travel time in minutes
 * @param {array} congestionData - Hourly congestion data
 * @returns {object} Optimal departure info
 */
export const findOptimalDeparture = (arrivalTime, travelTime, congestionData) => {
  const [hours, minutes] = arrivalTime.split(':').map(Number);
  const arrivalMinutes = hours * 60 + minutes;
  const bufferMinutes = 10;
  
  // Find lowest congestion window before arrival
  let bestHour = hours - Math.ceil(travelTime / 60) - 1;
  let lowestCongestion = 100;
  
  for (let i = Math.max(0, bestHour - 2); i <= bestHour + 1; i++) {
    if (i >= 0 && i < 24 && congestionData[i]) {
      if (congestionData[i].congestion < lowestCongestion) {
        lowestCongestion = congestionData[i].congestion;
        bestHour = i;
      }
    }
  }
  
  const departureHour = bestHour;
  const departureMinute = Math.max(0, minutes - (travelTime % 60));
  
  return {
    hour: departureHour,
    minute: departureMinute,
    congestion: lowestCongestion,
    confidence: Math.round(100 - lowestCongestion * 0.3)
  };
};

/**
 * Get congestion level label
 * @param {number} congestion - Congestion percentage
 * @returns {object} Label and color
 */
export const getCongestionLevel = (congestion) => {
  if (congestion < 30) {
    return { label: 'Low', color: 'text-secondary', bg: 'bg-secondary/20' };
  } else if (congestion < 60) {
    return { label: 'Moderate', color: 'text-accent', bg: 'bg-accent/20' };
  } else {
    return { label: 'High', color: 'text-error', bg: 'bg-error/20' };
  }
};

/**
 * Format time for display
 * @param {number} hour - Hour (0-23)
 * @param {number} minute - Minute (0-59)
 * @returns {string} Formatted time
 */
export const formatTime = (hour, minute) => {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
};

/**
 * Calculate distance between junctions (mock)
 * @returns {number} Distance in km
 */
export const calculateDistance = () => {
  return Math.round((Math.random() * 15 + 5) * 10) / 10; // 5-20 km
};
