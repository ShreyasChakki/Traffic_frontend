import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, AlertCircle } from 'lucide-react';
import IntersectionSelector from '../components/Control/IntersectionSelector';
import SignalStatus from '../components/Control/SignalStatus';
import OverrideButtons from '../components/Control/OverrideButtons';
import IntersectionPreview from '../components/Control/IntersectionPreview';
import ActivityLog from '../components/Control/ActivityLog';
import ScheduleTimeline from '../components/Control/ScheduleTimeline';
import PermissionGate from '../components/PermissionGate';
import { usePermissions } from '../hooks/usePermissions';
import { PERMISSIONS } from '../utils/rolePermissions';
import {
  getIntersections,
  getNextSignal,
  getDefaultDuration,
  createLogEntry,
  generateVehicleCounts,
  updateVehicleCount,
  generateSchedule
} from '../utils/signalLogic';

const ControlPanel = () => {
  const { can, isViewer, isAdmin, roleInfo } = usePermissions();
  const [selectedIntersection, setSelectedIntersection] = useState(null);
  const [signal, setSignal] = useState('red');
  const [timeRemaining, setTimeRemaining] = useState(45);
  const [vehicleCounts, setVehicleCounts] = useState(generateVehicleCounts());
  const [activityLogs, setActivityLogs] = useState([]);
  const [isOverridden, setIsOverridden] = useState(false);

  const intersections = getIntersections();
  const schedule = generateSchedule();

  const canModify = can(PERMISSIONS.MODIFY_SIGNALS);
  const canOverride = can(PERMISSIONS.OVERRIDE_SIGNALS);

  // Signal timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Auto-cycle to next signal
          if (!isOverridden) {
            const nextSignal = getNextSignal(signal);
            setSignal(nextSignal);
            addLog(`Signal automatically changed to ${nextSignal.toUpperCase()}`);
            return getDefaultDuration(nextSignal);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [signal, isOverridden]);

  // Update vehicle counts
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleCounts(prev => ({
        north: updateVehicleCount(prev.north, signal),
        south: updateVehicleCount(prev.south, signal),
        east: updateVehicleCount(prev.east, signal),
        west: updateVehicleCount(prev.west, signal)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [signal]);

  // Handle manual override
  const handleOverride = (color, duration) => {
    setSignal(color);
    setTimeRemaining(duration);
    setIsOverridden(true);
    addLog(`Manual override: Signal changed to ${color.toUpperCase()} for ${duration}s`, 'Admin');

    // Auto-reset after duration
    setTimeout(() => {
      setIsOverridden(false);
      addLog('Manual override expired, returning to auto mode');
    }, duration * 1000);
  };

  // Reset to auto mode
  const handleReset = () => {
    setIsOverridden(false);
    const nextSignal = getNextSignal(signal);
    setSignal(nextSignal);
    setTimeRemaining(getDefaultDuration(nextSignal));
    addLog('Reset to automatic mode', 'Admin');
  };

  // Add activity log
  const addLog = (action, user = 'System') => {
    const newLog = createLogEntry(action, user);
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Handle intersection selection
  const handleIntersectionSelect = (intersection) => {
    setSelectedIntersection(intersection);
    if (intersection) {
      addLog(`Selected intersection: ${intersection.name}`, 'Admin');
      setVehicleCounts(generateVehicleCounts());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Traffic Control Panel</h1>
          <p className="text-text-secondary">Manual Signal Management & Monitoring</p>
        </div>
        
        {/* Role-based Access Info */}
        {isViewer && (
          <div className="glass rounded-lg p-3 border border-yellow-500/30 bg-yellow-500/10">
            <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-medium">View-Only Mode</span>
            </div>
            <p className="text-xs text-yellow-600/70 dark:text-yellow-400/70 mt-1">
              You can monitor but cannot modify signals
            </p>
          </div>
        )}
      </div>

      {/* Intersection Selector */}
      <IntersectionSelector
        intersections={intersections}
        selected={selectedIntersection}
        onSelect={handleIntersectionSelect}
      />

      {selectedIntersection && (
        <>
          {/* Main Control Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Panel - Controls */}
            <div className="space-y-6">
              <SignalStatus signal={signal} timeRemaining={timeRemaining} />
              
              {/* Override Buttons - Only for Admin and Operator */}
              <PermissionGate 
                permission={PERMISSIONS.MODIFY_SIGNALS}
                fallback={
                  <div className="glass rounded-xl p-6 border border-text-secondary/10">
                    <div className="flex items-center gap-3 text-text-secondary">
                      <Lock className="w-5 h-5" />
                      <div>
                        <p className="font-medium">Controls Locked</p>
                        <p className="text-sm">Your role ({roleInfo?.name}) cannot modify signals</p>
                      </div>
                    </div>
                  </div>
                }
              >
                <OverrideButtons
                  currentSignal={signal}
                  onOverride={canOverride ? handleOverride : null}
                  onReset={handleReset}
                  disabled={!canModify}
                  overrideDisabled={!canOverride}
                />
              </PermissionGate>
            </div>

            {/* Right Panel - Preview */}
            <div className="space-y-6">
              <IntersectionPreview signal={signal} vehicleCounts={vehicleCounts} />
              <ActivityLog logs={activityLogs} />
            </div>
          </div>

          {/* Schedule Timeline */}
          <ScheduleTimeline schedule={schedule} />
        </>
      )}

      {!selectedIntersection && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-xl p-12 text-center border border-text-secondary/10"
        >
          <p className="text-text-secondary text-lg">
            Please select an intersection to begin control operations
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ControlPanel;
