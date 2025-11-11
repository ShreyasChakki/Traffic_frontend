import { motion } from 'framer-motion';
import { getSignalColorClass } from '../../utils/signalLogic';

/**
 * SignalStatus Component
 * Displays current signal status with countdown
 */
const SignalStatus = ({ signal, timeRemaining }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass rounded-xl p-8 border border-text-secondary/10 text-center"
    >
      <h3 className="text-lg font-semibold text-text-primary mb-6">Current Signal Status</h3>

      {/* Signal Light */}
      <div className="flex justify-center mb-6">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="relative"
        >
          <div className={`w-32 h-32 rounded-full ${getSignalColorClass(signal)} flex items-center justify-center`}>
            <div className="w-24 h-24 rounded-full bg-white/30" />
          </div>
          
          {/* Pulse ring */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut'
            }}
            className={`absolute inset-0 rounded-full ${signal === 'red' ? 'bg-error' : signal === 'yellow' ? 'bg-accent' : 'bg-secondary'}`}
          />
        </motion.div>
      </div>

      {/* Signal Label */}
      <div className="mb-4">
        <p className={`text-3xl font-bold uppercase ${
          signal === 'red' ? 'text-error' : 
          signal === 'yellow' ? 'text-accent' : 
          'text-secondary'
        }`}>
          {signal}
        </p>
      </div>

      {/* Countdown */}
      <div className="glass-light rounded-lg p-4">
        <p className="text-sm text-text-secondary mb-1">Time Remaining</p>
        <motion.p
          key={timeRemaining}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="text-4xl font-bold text-text-primary tabular-nums"
        >
          {timeRemaining}s
        </motion.p>
      </div>
    </motion.div>
  );
};

export default SignalStatus;
