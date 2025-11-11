import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Wifi, WifiOff } from 'lucide-react';

/**
 * MapContainer Component
 * Main map container with grid background and zoom controls
 */
const MapContainer = ({ children, zoom, onZoomIn, onZoomOut, isOnline }) => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-background">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1E293B 1px, transparent 1px),
            linear-gradient(to bottom, #1E293B 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Map Content with Zoom */}
      <motion.div
        animate={{ scale: zoom }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="absolute inset-0 origin-center"
      >
        {children}
      </motion.div>

      {/* Zoom Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="fixed bottom-6 right-6 z-40 flex flex-col space-y-2"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onZoomIn}
          disabled={zoom >= 2}
          className="glass p-3 rounded-lg border border-text-secondary/10 shadow-lg hover:border-primary/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomIn className="w-5 h-5 text-text-primary" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onZoomOut}
          disabled={zoom <= 0.5}
          className="glass p-3 rounded-lg border border-text-secondary/10 shadow-lg hover:border-primary/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ZoomOut className="w-5 h-5 text-text-primary" />
        </motion.button>

        {/* Zoom Level Indicator */}
        <div className="glass px-3 py-2 rounded-lg border border-text-secondary/10 shadow-lg text-center">
          <span className="text-xs font-semibold text-text-primary">
            {Math.round(zoom * 100)}%
          </span>
        </div>
      </motion.div>

      {/* Connection Status */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="fixed bottom-6 left-6 z-40"
      >
        <div className={`glass px-4 py-2 rounded-lg border ${
          isOnline ? 'border-secondary/30' : 'border-error/30'
        } shadow-lg flex items-center space-x-2`}>
          {isOnline ? (
            <>
              <Wifi className="w-4 h-4 text-secondary" />
              <span className="text-xs font-semibold text-secondary">Online</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4 text-error" />
              <span className="text-xs font-semibold text-error">Offline</span>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default MapContainer;
