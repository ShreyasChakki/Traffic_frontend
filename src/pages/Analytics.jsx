import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Car, Clock, MapPin, TrendingUp } from 'lucide-react';
import MetricCard from '../components/Analytics/MetricCard';
import LineChart from '../components/Analytics/LineChart';
import HeatmapGrid from '../components/Analytics/HeatmapGrid';
import BarChart from '../components/Analytics/BarChart';
import DataTable from '../components/Analytics/DataTable';
import {
  generateHourlyData,
  generateHeatmapData,
  generateIntersectionPerformance,
  generateComparisonData
} from '../utils/analyticsData';

const Analytics = () => {
  const [dateRange, setDateRange] = useState('7days');
  const [hourlyData] = useState(generateHourlyData());
  const [heatmapData] = useState(generateHeatmapData());
  const [performanceData] = useState(generateIntersectionPerformance());
  const [comparisonData] = useState(generateComparisonData());

  const handleExport = () => {
    // Generate report content
    const reportData = {
      title: 'Traffic Analytics Report',
      generatedAt: new Date().toLocaleString(),
      dateRange: dateRange === '7days' ? 'Last 7 Days' : dateRange === '30days' ? 'Last 30 Days' : 'This Month',
      metrics: {
        dailyTraffic: '45,234',
        peakHour: '6:00 PM',
        mostCongested: 'Park Street',
        efficiency: '87%'
      },
      intersections: comparisonData,
      performance: performanceData
    };

    // Create CSV content
    let csvContent = `Traffic Analytics Report\n`;
    csvContent += `Generated: ${reportData.generatedAt}\n`;
    csvContent += `Period: ${reportData.dateRange}\n\n`;
    
    csvContent += `Key Metrics\n`;
    csvContent += `Average Daily Traffic,${reportData.metrics.dailyTraffic}\n`;
    csvContent += `Peak Hour,${reportData.metrics.peakHour}\n`;
    csvContent += `Most Congested,${reportData.metrics.mostCongested}\n`;
    csvContent += `Efficiency Score,${reportData.metrics.efficiency}\n\n`;
    
    csvContent += `Intersection Comparison\n`;
    csvContent += `Intersection,Avg Wait Time (s),Vehicle Count,Efficiency %,Trend\n`;
    comparisonData.forEach(row => {
      csvContent += `${row.name},${row.waitTime},${row.vehicles},${row.efficiency},${row.trend}\n`;
    });
    
    csvContent += `\nIntersection Performance\n`;
    csvContent += `Intersection,Efficiency %,Trend\n`;
    performanceData.forEach(row => {
      csvContent += `${row.name},${row.efficiency},${row.trend}\n`;
    });

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `traffic-analytics-report-${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    console.log('Report downloaded successfully');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Traffic Analytics</h1>
          <p className="text-text-secondary">Comprehensive traffic data analysis and insights</p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Date Range Selector */}
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors cursor-pointer"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="month">This Month</option>
          </select>

          {/* Export Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExport}
            className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg font-medium transition-all duration-300 shadow-[0_0_20px_rgba(44,123,229,0.3)]"
          >
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Car}
          label="Average Daily Traffic"
          value="45,234"
          color="primary"
          delay={0}
        />
        <MetricCard
          icon={Clock}
          label="Peak Hour"
          value="6:00 PM"
          color="accent"
          delay={0.1}
        />
        <MetricCard
          icon={MapPin}
          label="Most Congested"
          value="Park Street"
          color="error"
          delay={0.2}
        />
        <MetricCard
          icon={TrendingUp}
          label="Efficiency Score"
          value="87%"
          trend={8}
          color="secondary"
          delay={0.3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <LineChart
            data={hourlyData}
            title="Peak Hours Analysis (24h)"
          />
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <BarChart
            data={performanceData}
            title="Intersection Performance"
          />
        </motion.div>
      </div>

      {/* Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <HeatmapGrid
          data={heatmapData}
          title="Congestion Heatmap (7 Days × 24 Hours)"
        />
      </motion.div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <DataTable
          data={comparisonData}
          title="Intersection Comparison"
        />
      </motion.div>
    </motion.div>
  );
};

export default Analytics;
