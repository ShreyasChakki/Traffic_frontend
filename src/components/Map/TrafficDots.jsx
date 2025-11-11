import { motion } from 'framer-motion';
import { generateTrafficDots } from '../../utils/mapHelpers';

/**
 * TrafficDots Component
 * Animated dots representing vehicle movement
 */
const TrafficDots = () => {
  const dots = generateTrafficDots();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className={`absolute w-2 h-2 rounded-full ${dot.color} opacity-60`}
          initial={{
            [dot.direction === 'horizontal' ? 'left' : 'top']: `${dot.startX}%`,
            [dot.direction === 'horizontal' ? 'top' : 'left']: `${dot.startY}%`
          }}
          animate={{
            [dot.direction === 'horizontal' ? 'left' : 'top']: 
              dot.direction === 'horizontal' 
                ? ['0%', '100%', '0%']
                : ['0%', '100%', '0%']
          }}
          transition={{
            duration: dot.speed,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
};

export default TrafficDots;
