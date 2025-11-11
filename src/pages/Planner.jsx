import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Flag, Clock, Calendar, Navigation, ArrowLeftRight, CheckCircle, TrendingUp } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import {
  getJunctions,
  generateCongestionPattern,
  calculateTravelTime,
  findOptimalDeparture,
  getCongestionLevel,
  formatTime,
  calculateDistance
} from '../utils/plannerHelpers';

const Planner = () => {
  const [start, setStart] = useState('');
  const [destination, setDestination] = useState('');
  const [arrivalTime, setArrivalTime] = useState('09:00');
  const [isPlanning, setIsPlanning] = useState(false);
  const [results, setResults] = useState(null);

  const junctions = getJunctions();

  const handleSwap = () => {
    const temp = start;
    setStart(destination);
    setDestination(temp);
  };

  const handlePlan = async () => {
    if (!start || !destination) {
      toast.error('Please select both start and destination');
      return;
    }
    if (start === destination) {
      toast.error('Start and destination cannot be the same');
      return;
    }

    setIsPlanning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const congestionData = generateCongestionPattern(false);
    const distance = calculateDistance();
    const avgCongestion = congestionData.reduce((sum, d) => sum + d.congestion, 0) / congestionData.length;
    const travelTime = calculateTravelTime(distance, avgCongestion);
    const optimal = findOptimalDeparture(arrivalTime, travelTime, congestionData);

    setResults({
      distance,
      travelTime,
      optimal,
      congestionData,
      alternatives: [
        { time: formatTime(optimal.hour - 1, optimal.minute), duration: travelTime + 5, congestion: 45 },
        { time: formatTime(optimal.hour + 1, optimal.minute), duration: travelTime + 10, congestion: 70 },
        { time: formatTime(optimal.hour + 2, optimal.minute), duration: travelTime + 3, congestion: 35 }
      ]
    });

    setIsPlanning(false);
    toast.success('Journey planned successfully!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <Toaster position="top-right" />

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Predictive Travel Planner</h1>
        <p className="text-text-secondary">Plan your journey with AI-powered traffic insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="glass rounded-xl p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Journey Details</h3>

            {/* Start */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-text-secondary mb-2">
                <MapPin className="w-4 h-4" />
                <span>Starting Point</span>
              </label>
              <select
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full px-4 py-3 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
              >
                <option value="">Select starting point...</option>
                {junctions.filter(j => j.name !== destination).map(j => (
                  <option key={j.id} value={j.name}>{j.name}</option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9, rotate: 180 }}
                onClick={handleSwap}
                className="p-2 bg-primary/20 hover:bg-primary/30 rounded-full transition-colors"
              >
                <ArrowLeftRight className="w-5 h-5 text-primary" />
              </motion.button>
            </div>

            {/* Destination */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-text-secondary mb-2">
                <Flag className="w-4 h-4" />
                <span>Destination</span>
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-4 py-3 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
              >
                <option value="">Select destination...</option>
                {junctions.filter(j => j.name !== start).map(j => (
                  <option key={j.id} value={j.name}>{j.name}</option>
                ))}
              </select>
            </div>

            {/* Arrival Time */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-text-secondary mb-2">
                <Clock className="w-4 h-4" />
                <span>Desired Arrival Time</span>
              </label>
              <input
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="w-full px-4 py-3 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
              />
            </div>

            {/* Plan Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePlan}
              disabled={!start || !destination || isPlanning}
              className={`w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-semibold transition-all ${
                start && destination && !isPlanning
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_30px_rgba(44,123,229,0.5)]'
                  : 'bg-card/50 text-text-secondary cursor-not-allowed'
              }`}
            >
              {isPlanning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Navigation className="w-5 h-5" />
                  </motion.div>
                  <span>Planning...</span>
                </>
              ) : (
                <>
                  <Navigation className="w-5 h-5" />
                  <span>Plan Journey</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Results Panel */}
        <AnimatePresence>
          {results && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-3 space-y-4"
            >
              {/* Optimal Departure */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5 }}
                className="glass rounded-xl p-6 border-2 border-secondary/30 shadow-[0_0_30px_rgba(40,167,69,0.3)]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-6 h-6 text-secondary animate-pulse" />
                      <h3 className="text-lg font-semibold text-text-primary">Recommended Departure</h3>
                    </div>
                    <p className="text-4xl font-bold text-secondary mb-2">
                      {formatTime(results.optimal.hour, results.optimal.minute)}
                    </p>
                    <p className="text-text-secondary">Travel Time: {results.travelTime} minutes</p>
                  </div>
                  <div className="text-center">
                    <div className="relative w-20 h-20">
                      <svg className="transform -rotate-90 w-20 h-20">
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-card"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 36}`}
                          strokeDashoffset={`${2 * Math.PI * 36 * (1 - results.optimal.confidence / 100)}`}
                          className="text-secondary"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-text-primary">{results.optimal.confidence}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">Confidence</p>
                  </div>
                </div>

                {/* Route Summary */}
                <div className="grid grid-cols-4 gap-3 pt-4 border-t border-text-secondary/10">
                  <div className="text-center">
                    <p className="text-xs text-text-secondary">Distance</p>
                    <p className="text-sm font-semibold text-text-primary">{results.distance} km</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-text-secondary">Signals</p>
                    <p className="text-sm font-semibold text-text-primary">4</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-text-secondary">Traffic</p>
                    <span className={`text-sm font-semibold ${getCongestionLevel(results.optimal.congestion).color}`}>
                      {getCongestionLevel(results.optimal.congestion).label}
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-text-secondary">Fuel</p>
                    <p className="text-sm font-semibold text-secondary">Good</p>
                  </div>
                </div>
              </motion.div>

              {/* Alternative Times */}
              <div className="grid grid-cols-3 gap-3">
                {results.alternatives.map((alt, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="glass rounded-lg p-4 cursor-pointer hover:border-primary/30 border border-transparent transition-all"
                  >
                    <p className="text-lg font-bold text-text-primary mb-1">{alt.time}</p>
                    <p className="text-sm text-text-secondary mb-2">{alt.duration} mins</p>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        alt.congestion < 30 ? 'bg-secondary' :
                        alt.congestion < 60 ? 'bg-accent' : 'bg-error'
                      }`} />
                      <span className="text-xs text-text-secondary">
                        {alt.congestion < 30 ? 'Light' : alt.congestion < 60 ? 'Moderate' : 'Heavy'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Congestion Graph */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Traffic Pattern Throughout the Day</h3>
                <div className="relative h-48">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="congestionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#DC3545" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="#FFC107" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#28A745" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <motion.polyline
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                      points={results.congestionData.map((d, i) => 
                        `${(i / 23) * 100},${100 - d.congestion}`
                      ).join(' ')}
                      fill="none"
                      stroke="#2C7BE5"
                      strokeWidth="0.5"
                    />
                    <polygon
                      points={`0,100 ${results.congestionData.map((d, i) => 
                        `${(i / 23) * 100},${100 - d.congestion}`
                      ).join(' ')} 100,100`}
                      fill="url(#congestionGradient)"
                    />
                  </svg>
                </div>
                <div className="flex justify-between text-xs text-text-secondary mt-2">
                  <span>5 AM</span>
                  <span>12 PM</span>
                  <span>11 PM</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!results && (
          <div className="lg:col-span-3 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-primary/30 mx-auto mb-4" />
              <p className="text-text-secondary">Enter journey details to see predictions</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Planner;
