import { motion } from 'framer-motion';
import { AlertOctagon, RefreshCw, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

/**
 * QuickActions Component
 * Displays action buttons for quick operations
 */
const QuickActions = () => {
  const navigate = useNavigate();

  const handleEmergencyOverride = () => {
    toast.success('Emergency Override activated! All signals set to priority mode.', {
      icon: '🚨',
      duration: 3000
    });
    setTimeout(() => {
      navigate('/emergency');
    }, 1000);
  };

  const handleSyncSignals = () => {
    toast.loading('Syncing all signals...', { duration: 2000 });
    setTimeout(() => {
      toast.success('All signals synchronized successfully!', {
        icon: '✅',
        duration: 3000
      });
    }, 2000);
  };

  const handleGenerateReport = () => {
    toast.loading('Generating report...', { duration: 2000 });
    setTimeout(() => {
      // Create CSV content
      const reportData = `Traffic Report - ${new Date().toLocaleString()}\n\n`;
      const csvContent = reportData + 
        'Metric,Value\n' +
        'Active Intersections,24\n' +
        'Vehicles/Hour,1547\n' +
        'Avg Wait Time,45s\n' +
        'Emergency Alerts,3\n' +
        'System Efficiency,87%\n';
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `traffic-report-${Date.now()}.csv`;
      link.click();
      
      toast.success('Report generated and downloaded!', {
        icon: '📊',
        duration: 3000
      });
    }, 2000);
  };

  const actions = [
    {
      id: 'emergency',
      label: 'Emergency Override',
      icon: AlertOctagon,
      color: 'error',
      onClick: handleEmergencyOverride
    },
    {
      id: 'sync',
      label: 'Sync All Signals',
      icon: RefreshCw,
      color: 'primary',
      onClick: handleSyncSignals
    },
    {
      id: 'report',
      label: 'Generate Report',
      icon: FileText,
      color: 'secondary',
      onClick: handleGenerateReport
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      error: 'bg-error hover:bg-error/80 shadow-[0_0_20px_rgba(220,53,69,0.3)] hover:shadow-[0_0_30px_rgba(220,53,69,0.5)]',
      primary: 'bg-primary hover:bg-primary/80 shadow-[0_0_20px_rgba(44,123,229,0.3)] hover:shadow-[0_0_30px_rgba(44,123,229,0.5)]',
      secondary: 'bg-secondary hover:bg-secondary/80 shadow-[0_0_20px_rgba(40,167,69,0.3)] hover:shadow-[0_0_30px_rgba(40,167,69,0.5)]'
    };
    return colors[color];
  };

  return (
    <div className="glass rounded-xl p-6 border border-text-secondary/10">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={action.onClick}
            className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 ${getColorClasses(action.color)}`}
          >
            <action.icon className="w-5 h-5" />
            <span>{action.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
