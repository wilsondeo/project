import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  const navItems = ['Home', 'Company', 'Services', 'Demos', 'Blog', 'Resource', 'Contact Us', 'Career'];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900/90 to-pink-600/90 backdrop-blur-md border-b border-white/10"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-white font-bold text-xl">HexaLearn</span>
            <span className="text-gray-300 text-sm">eLearning solutions</span>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ scale: 1.05, color: '#ec489a' }}
                className="text-white hover:text-pink-400 transition-colors duration-300"
              >
                {item}
              </motion.a>
            ))}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-tl-2xl rounded-bl-2xl rounded-br-2xl transition-colors duration-300 cursor-pointer">
                Reach Us
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 transform rotate-45"></div>
            </motion.div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;