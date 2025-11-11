/**
 * Unauthorized Page
 * Shown when user tries to access a page they don't have permission for
 */

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="bg-red-100 dark:bg-red-900/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6"
        >
          <ShieldAlert className="w-12 h-12 text-red-600 dark:text-red-400" />
        </motion.div>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Access Denied
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
          You don't have permission to access this page.
        </p>
        
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-8">
          This area is restricted to authorized users only.
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all"
          >
            Go to Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Unauthorized;
