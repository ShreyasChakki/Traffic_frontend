import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

/**
 * IntersectionSelector Component
 * Dropdown to select intersection for control
 */
const IntersectionSelector = ({ intersections, selected, onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-xl p-6 border border-text-secondary/10"
    >
      <div className="flex items-center space-x-2 mb-4">
        <MapPin className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-text-primary">Select Intersection</h3>
      </div>

      <select
        value={selected?.id || ''}
        onChange={(e) => {
          const intersection = intersections.find(i => i.id === parseInt(e.target.value));
          onSelect(intersection);
        }}
        className="w-full px-4 py-3 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50 transition-colors cursor-pointer text-lg font-medium"
      >
        <option value="">Choose an intersection...</option>
        {intersections.map((intersection) => (
          <option key={intersection.id} value={intersection.id}>
            {intersection.name}
          </option>
        ))}
      </select>

      {selected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-3 bg-primary/10 border border-primary/30 rounded-lg"
        >
          <p className="text-sm text-primary font-medium">
            Now controlling: {selected.name}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default IntersectionSelector;
