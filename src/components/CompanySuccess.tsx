import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const CompanySuccess = () => {
  const stats = [
    { number: 13486, label: 'eLearning Modules', suffix: '+' },
    { number: 7241, label: 'Course Conversions', suffix: '+' },
    { number: 6872, label: 'Projects', suffix: '+' },
    { number: 8256, label: 'Animations', suffix: '+' }
  ];

  // Bubble colors (alternate between #CA9BE3 and #A4AAF4)
  const bubbleColors = ["#CA9BE3", "#A4AAF4"];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-200 to-pink-200 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 ">
        <div
          className="absolute inset-0 bg-no-repeat bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://hexalearn.com/wp-content/uploads/2025/08/Bg-1.png')",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-[#F0409B] mb-4">
            Fast facts
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="text-center relative"
            >
              <div className="p-8 relative">
                {/* Bubble shifted right */}
                <div
                  className="absolute w-16 h-16 rounded-full -z-10"
                  style={{
                    backgroundColor: bubbleColors[index % bubbleColors.length],
                    inset: "29px",
                    insetInlineStart: "198px",
                    opacity: 0.5, // keep soft look
                  }}
                ></div>

                <div className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2 relative">
                  <CountUp end={stat.number} duration={2} separator="," />
                  {stat.suffix}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#E36982] to-[#C64FB7] hover:from-[#C64FB7] hover:to-[#E36982] text-white px-8 py-2 rounded-full text-lg font-semibold shadow-lg transition-all duration-300"
          >
            View Case Studies
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanySuccess;
