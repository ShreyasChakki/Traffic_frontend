import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="border-t border-text-secondary/10 glass-light mt-auto"
    >
      <div className="px-6 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          {/* Copyright */}
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <span>© {currentYear} Smart Traffic IoT.</span>
            <span className="hidden md:inline">All rights reserved.</span>
          </div>

          {/* Made with love */}
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <span>Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              <Heart className="w-4 h-4 text-error fill-error" />
            </motion.div>
            <span>for Smart Cities</span>
          </div>

          {/* Version */}
          <div className="text-sm text-text-secondary">
            <span className="px-2 py-1 rounded bg-card/50">v1.0.0</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
