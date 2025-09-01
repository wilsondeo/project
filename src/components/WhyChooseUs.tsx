import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState('Custom eLearning');

  const tabs = [
    {
      name: 'Custom eLearning',
      content: {
        title: 'Custom eLearning',
        description:
          'At HexaLearn, advanced technologies and strategies are used to ensure the learning experience aligns with project goals. Our diverse team of creative professionals provides custom personalized eLearning solutions.',
      },
    },
    {
      name: 'Online Marketing',
      content: {
        title: 'Online Marketing',
        description:
          'Our digital marketing experts create comprehensive strategies to boost your online presence and drive meaningful engagement with your target audience.',
      },
    },
    {
      name: 'Web Applications',
      content: {
        title: 'Web Applications',
        description:
          'We develop cutting-edge web applications using the latest technologies to deliver scalable, secure, and user-friendly solutions.',
      },
    },
    {
      name: 'Creative Design',
      content: {
        title: 'Creative Design',
        description:
          'Our creative team brings your vision to life with stunning visual designs that captivate and engage your audience across all platforms.',
      },
    },
  ];

  const activeContent = tabs.find((tab) => tab.name === activeTab)?.content;

  return (
    <section
      className="pb-16 pt-4 relative bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://hexalearn.com/internal/redesgin/img/Why%20Choose%20Us/Bg.png')",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32 items-center">
          {/* LEFT IMAGE + BUTTONS */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            {/* FIXED IMAGE */}
            <motion.img
              src="https://hexalearn.com/internal/redesgin/img/Why%20Choose%20Us/Img.png"
              alt="Why Choose Us"
              className="w-full h-full object-cover rounded-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />

            {/* BUTTON WRAPPER */}
            <div className="mt-6 flex flex-col gap-3 lg:absolute lg:bottom-8 lg:left-[75%] lg:mt-0 lg:space-y-2 min-w-[220px]">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  whileHover={{ scale: 1.03 }}
                  className={`flex items-center w-full rounded-lg text-sm font-semibold transition-all duration-300 overflow-hidden
                    ${
                      activeTab === tab.name
                        ? 'bg-[#9637c5c2] text-white'
                        : 'bg-[#8531aec4] text-white hover:border-purple-800'
                    }`}
                >
                  {/* Arrow box */}
                  <span
                    className={`flex items-center justify-center px-3 py-3 text-lg font-bold
                      ${
                        activeTab === tab.name
                          ? 'bg-[#8531aec4] text-purple-900'
                          : 'bg-[#0404049e] text-white'
                      }`}
                  >
                    ➝
                  </span>

                  {/* Text */}
                  <span className="flex-1 text-left px-4">{tab.name}</span>
                </motion.button>
              ))}
            </div>

            {/* MOBILE: Content below tabs */}
            <div className="lg:hidden mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/70 backdrop-blur-md p-4 rounded-lg shadow-md"
                >
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    {activeContent?.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {activeContent?.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-[#E36982] to-[#C64FB7] hover:from-[#C64FB7] hover:to-[#E36982] px-6 py-2 rounded-full transition-colors duration-300 font-medium text-white"
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* RIGHT CONTENT (only desktop) */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2 hidden lg:block"
          >
            <motion.h2
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-[3rem] font-semibold text-[#1B191A] mt-16"
            >
              Why <span className="text-[#C737BA] font-extrabold">Choose Us</span>
            </motion.h2>
            <div className="text-[#1b41a4c9] font-semibold mb-8 text-lg">
              Today, we all aspire to know things at our fingertips.<br />So, we made
              your aspiration - Our goal!
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-3xl font-medium text-gray-800 mb-4">
                  {activeContent?.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {activeContent?.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-[#E36982] to-[#C64FB7] hover:from-[#C64FB7] hover:to-[#E36982] px-8 py-3 rounded-full transition-colors duration-300 font-medium text-white"
                >
                  Learn More
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
