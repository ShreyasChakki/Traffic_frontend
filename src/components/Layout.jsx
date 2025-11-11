import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex flex-1 pt-16 relative">
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-6 overflow-y-auto overflow-x-hidden"
        >
          <div className="max-w-7xl mx-auto pb-32">
            {children}
          </div>
        </motion.main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
