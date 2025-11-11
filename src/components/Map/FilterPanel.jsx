import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

/**
 * FilterPanel Component
 * Filter controls for map intersections
 */
const FilterPanel = ({ searchQuery, onSearchChange, filter, onFilterChange, showEmergency, onEmergencyToggle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-20 left-6 z-40 w-80"
    >
      <div className="glass rounded-xl p-4 border border-text-secondary/10 shadow-xl space-y-4">
        {/* Header */}
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-text-primary">Filters</h3>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search intersection..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>

        {/* Filter Dropdown */}
        <div>
          <label className="block text-xs text-text-secondary mb-2">Status Filter</label>
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="w-full px-3 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-sm text-text-primary focus:outline-none focus:border-primary/50 transition-colors cursor-pointer"
          >
            <option value="all">Show All</option>
            <option value="congested">Congested Only</option>
          </select>
        </div>

        {/* Toggle Switches */}
        <div className="space-y-3 pt-2 border-t border-text-secondary/10">
          {/* Emergency Routes Toggle */}
          <label className="flex items-center justify-between cursor-pointer group">
            <span className="text-sm text-text-primary group-hover:text-white transition-colors">
              Emergency Routes
            </span>
            <div className="relative">
              <input
                type="checkbox"
                checked={showEmergency}
                onChange={(e) => onEmergencyToggle(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-card/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </div>
          </label>

          {/* Stats */}
          <div className="pt-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Total Intersections</span>
              <span className="font-semibold text-text-primary">10</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Congested</span>
              <span className="font-semibold text-error">3</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterPanel;
