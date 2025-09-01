import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SectorsWeServe = () => {
  const topRowSectors = [
    'Resources', 'Logistics', 'BFSI', 'FMCG', 'TMT', 'Healthcare', 'Fire & Safety'
  ];

  const bottomRowSectors = [
    'Performance Management', 'Energy & Utilities', 'Compliance', 'Soft Skills', 'Automobiles', 'Real Estate'
  ];

  return (
    <section className="py-20 bg-black text-white overflow-hidden">
      <div className="w-full">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 px-6"
        >
          <span className="text-purple-400">Sectors</span> we Serve
        </motion.h2>

        <div className="space-y-8">
          {/* Top Row - Right to Left */}
          <div className="relative overflow-hidden w-full">
            <motion.div
              animate={{ x: ['0%', '-50%'] }} // Only half so it's seamless
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="flex space-x-8 w-max"
            >
              {[...topRowSectors, ...topRowSectors].map((sector, index) => (
                <motion.div
                  key={`top-${sector}-${index}`}
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  }}
                  className="bg-gray-800 px-8 py-4 rounded-2xl min-w-[200px] text-center border border-purple-500/30 hover:border-purple-400 transition-all duration-300 flex-shrink-0"
                >
                  <span className="text-lg font-medium whitespace-nowrap">
                    {sector}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Row - Left to Right */}
          <div className="relative overflow-hidden w-full">
            <motion.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="flex space-x-8 w-max"
            >
              {[...bottomRowSectors, ...bottomRowSectors].map((sector, index) => (
                <motion.div
                  key={`bottom-${sector}-${index}`}
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: 'rgba(236, 72, 153, 0.2)',
                  }}
                  className="bg-gray-800 px-8 py-4 rounded-2xl min-w-[200px] text-center border border-pink-500/30 hover:border-pink-400 transition-all duration-300 flex-shrink-0"
                >
                  <span className="text-lg font-medium whitespace-nowrap">
                    {sector}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectorsWeServe;
