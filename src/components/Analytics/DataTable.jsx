import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * DataTable Component
 * Sortable comparison table
 */
const DataTable = ({ data, title }) => {
  const navigate = useNavigate();
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    return sortConfig.direction === 'asc'
      ? aValue - bValue
      : bValue - aValue;
  });

  const columns = [
    { key: 'name', label: 'Intersection', align: 'left' },
    { key: 'waitTime', label: 'Avg. Wait Time', align: 'center' },
    { key: 'vehicles', label: 'Vehicle Count', align: 'center' },
    { key: 'efficiency', label: 'Efficiency %', align: 'center' },
    { key: 'trend', label: 'Trend', align: 'center' }
  ];

  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-text-secondary/10">
              {columns.map((column) => (
                <th
                  key={column.key}
                  onClick={() => handleSort(column.key)}
                  className={`px-4 py-3 text-${column.align} text-xs font-semibold text-text-secondary uppercase tracking-wider cursor-pointer hover:text-primary transition-colors group`}
                >
                  <div className={`flex items-center ${column.align === 'center' ? 'justify-center' : column.align === 'right' ? 'justify-end' : 'justify-start'} space-x-1`}>
                    <span>{column.label}</span>
                    <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, index) => (
              <motion.tr
                key={row.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="border-b border-text-secondary/5 hover:bg-card/30 transition-colors group"
              >
                <td className="px-4 py-4">
                  <button
                    onClick={() => navigate('/map')}
                    className="text-sm font-medium text-text-primary hover:text-primary transition-colors text-left"
                  >
                    {row.name}
                  </button>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="text-sm text-text-primary">{row.waitTime}s</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="text-sm text-text-primary">{row.vehicles.toLocaleString()}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    row.efficiency >= 80 ? 'bg-secondary/20 text-secondary' :
                    row.efficiency >= 60 ? 'bg-accent/20 text-accent' :
                    'bg-error/20 text-error'
                  }`}>
                    {row.efficiency}%
                  </span>
                </td>
                <td className="px-4 py-4 text-center">
                  {row.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-secondary mx-auto" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-error mx-auto" />
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
