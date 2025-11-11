import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Car, Clock, AlertTriangle, Map as MapIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import StatsCard from '../components/Dashboard/StatsCard';
import EventItem from '../components/Dashboard/EventItem';
import SimpleBarChart from '../components/Dashboard/SimpleBarChart';
import QuickActions from '../components/Dashboard/QuickActions';
import { dashboardService } from '../services';
import {
  generateRandomEvent,
  getTimeAgo,
  generateIntersections,
  generateChartData,
  getStatusColor
} from '../utils/dashboardHelpers';

const Dashboard = () => {
  const navigate = useNavigate();

  // State management
  const [stats, setStats] = useState({
    intersections: 24,
    trafficFlow: 1547,
    waitTime: 45,
    alerts: 3
  });

  const [events, setEvents] = useState([]);
  const [intersections, setIntersections] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data from backend
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch stats
      const statsResponse = await dashboardService.getDashboardStats();
      if (statsResponse.success) {
        setStats({
          intersections: statsResponse.data.activeIntersections || 24,
          trafficFlow: statsResponse.data.currentFlow || 1547,
          waitTime: statsResponse.data.avgWaitTime || 45,
          alerts: statsResponse.data.activeAlerts || 3
        });
      }

      // Fetch events
      const eventsResponse = await dashboardService.getEvents({ limit: 10 });
      if (eventsResponse.success) {
        setEvents(eventsResponse.data.events || []);
      }

      // Fetch traffic status for chart
      const trafficResponse = await dashboardService.getTrafficStatus();
      if (trafficResponse.success && trafficResponse.data.chartData) {
        setChartData(trafficResponse.data.chartData);
      } else {
        // Fallback to generated data
        setChartData(generateChartData());
      }

      setLastUpdate(new Date());
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      toast.error('Failed to load dashboard data');
      
      // Fallback to mock data on error
      const initialEvents = Array.from({ length: 5 }, () => generateRandomEvent());
      setEvents(initialEvents);
      setIntersections(generateIntersections());
      setChartData(generateChartData());
    } finally {
      setLoading(false);
    }
  };

  // Initialize data on mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Refresh data every 30 seconds
  useEffect(() => {
    const refreshInterval = setInterval(() => {
      fetchDashboardData();
    }, 30000);

    return () => clearInterval(refreshInterval);
  }, []);

  // Poll for new events every 10 seconds
  useEffect(() => {
    const eventInterval = setInterval(async () => {
      try {
        const response = await dashboardService.getEvents({ limit: 10 });
        if (response.success && response.data.events) {
          setEvents(response.data.events);
          setLastUpdate(new Date());
        }
      } catch (error) {
        console.error('Event polling error:', error);
      }
    }, 10000);

    return () => clearInterval(eventInterval);
  }, []);

  // Update event timestamps every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setEvents(prev => prev.map(event => ({
        ...event,
        timeAgo: getTimeAgo(event.timestamp)
      })));
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Event handlers
  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleIntersectionClick = () => {
    navigate('/map');
  };

  const handleAlertsClick = () => {
    navigate('/emergency');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Traffic Control Dashboard</h1>
        <p className="text-text-secondary">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={MapPin}
          value={stats.intersections}
          label="Active Intersections"
          color="primary"
          delay={0}
          onClick={handleIntersectionClick}
        />
        <StatsCard
          icon={Car}
          value={stats.trafficFlow}
          label="Vehicles/Hour"
          trend={{ value: 12 }}
          color="secondary"
          delay={0.1}
        />
        <StatsCard
          icon={Clock}
          value={`${stats.waitTime}s`}
          label="Avg. Wait Time"
          trend={{ value: -8 }}
          color="accent"
          delay={0.2}
        />
        <StatsCard
          icon={AlertTriangle}
          value={stats.alerts}
          label="Emergency Alerts"
          color="error"
          delay={0.3}
          pulse={stats.alerts > 0}
          onClick={handleAlertsClick}
        />
      </div>

      {/* Traffic Status Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Traffic Map Preview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass rounded-xl p-6 border border-primary/30 shadow-[0_0_20px_rgba(44,123,229,0.2)]"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-4">Live Traffic Map</h3>
          
          {/* Map Preview */}
          <div className="relative h-64 bg-card/50 rounded-lg overflow-hidden mb-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <MapIcon className="w-16 h-16 text-primary/30" />
            </div>

            {/* Intersection Markers */}
            {intersections.map((intersection, index) => (
              <motion.div
                key={intersection.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: 'spring', bounce: 0.5 }}
                className="absolute"
                style={{ top: intersection.position.top, left: intersection.position.left }}
              >
                <div className="relative group cursor-pointer">
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(intersection.status)} animate-pulse`} />
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-card border border-primary/30 rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                      <p className="text-sm font-semibold text-text-primary">{intersection.name}</p>
                      <p className="text-xs text-text-secondary">{intersection.vehicles} vehicles</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleIntersectionClick}
            className="w-full py-2 bg-primary hover:bg-primary/80 text-white rounded-lg font-medium transition-all duration-300 shadow-[0_0_20px_rgba(44,123,229,0.3)]"
          >
            View Full Map
          </motion.button>
        </motion.div>

        {/* Recent Events Feed */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass rounded-xl p-6 border border-text-secondary/10"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Events</h3>
          
          <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
            {events.map((event, index) => (
              <EventItem
                key={event.id}
                event={event}
                index={index}
                onClick={handleEventClick}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Signal Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <SimpleBarChart
          data={chartData}
          title="Signal Efficiency (Last 7 Days)"
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <QuickActions />
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
