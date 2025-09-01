import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomerVoices = () => {
  const [selectedPin, setSelectedPin] = useState<number | null>(1);

  const testimonials = [
    {
      id: 1,
      company: 'Amazon',
      position: 'Product Manager, Amazon',
      message: 'Thank you! Your hard work helped meet our tight deadlines out of the park! I genuinely appreciate all your hard work, dedication and attention to detail.',
      location: { x: 25, y: 45 }
    },
    {
      id: 2,
      company: 'Google',
      position: 'Learning Director',
      message: 'HexaLearn delivered exceptional eLearning solutions that transformed our employee training programs.',
      location: { x: 20, y: 50 }
    },
    {
      id: 3,
      company: 'IKEA',
      position: 'Training Manager',
      message: 'Outstanding service and attention to detail. The team exceeded our expectations in every way.',
      location: { x: 50, y: 30 }
    },
    {
      id: 4,
      company: 'Maersk',
      position: 'Operations Lead',
      message: 'Professional, efficient, and results-driven. HexaLearn is our go-to partner for eLearning solutions.',
      location: { x: 70, y: 55 }
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <span className="text-purple-600">Customer</span> Voices:  
          
            <span className="pl-2 text-pink-600 font-bold">Hear What</span> They Say!
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Testimonial Display */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <AnimatePresence mode="wait">
              {selectedPin ? (
                <motion.div
                  key={selectedPin}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white border-2 border-purple-200 p-8 rounded-2xl shadow-xl"
                >
                  {(() => {
                    const testimonial = testimonials.find(t => t.id === selectedPin);
                    return testimonial ? (
                      <div>
                        <div className="text-6xl text-purple-300 mb-4">"</div>
                        <div className="mb-6">
                          <div className="font-bold text-gray-800 text-lg mb-1">
                            - {testimonial.company}
                          </div>
                          <div className="text-gray-600 mb-4">{testimonial.position}</div>
                        </div>
                        <p className="text-lg text-gray-700 italic leading-relaxed">
                          {testimonial.message}
                        </p>
                      </div>
                    ) : null;
                  })()}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center p-12 bg-gray-50 rounded-2xl"
                >
                  <div className="text-gray-400 text-lg">
                    Click on the pins to see customer testimonials
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="flex justify-start space-x-4">
              <motion.button
                onClick={() => {
                  const currentIndex = testimonials.findIndex(t => t.id === selectedPin);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : testimonials.length - 1;
                  setSelectedPin(testimonials[prevIndex].id);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-colors duration-300"
              >
                ←
              </motion.button>
              <motion.button
                onClick={() => {
                  const currentIndex = testimonials.findIndex(t => t.id === selectedPin);
                  const nextIndex = currentIndex < testimonials.length - 1 ? currentIndex + 1 : 0;
                  setSelectedPin(testimonials[nextIndex].id);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-colors duration-300"
              >
                →
              </motion.button>
            </div>
          </motion.div>

          {/* World Map */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl overflow-hidden">
              {/* World Map SVG */}
              <svg
                className="w-full h-full"
                viewBox="0 0 1000 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* North America */}
                <path
                  d="M50 150 Q150 100 250 150 L300 200 Q250 250 150 230 Q100 200 50 150 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
                {/* Europe */}
                <path
                  d="M400 120 Q500 80 600 120 L650 170 Q600 220 500 200 Q450 170 400 120 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
                {/* Asia */}
                <path
                  d="M650 140 Q750 100 850 140 L900 190 Q850 240 750 220 Q700 190 650 140 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
                {/* Africa */}
                <path
                  d="M420 220 Q520 180 580 220 L600 320 Q550 380 480 360 Q440 320 420 220 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
                {/* South America */}
                <path
                  d="M200 280 Q280 240 320 280 L340 400 Q300 450 240 430 Q200 400 200 280 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
                {/* Australia */}
                <path
                  d="M750 320 Q820 300 870 320 L890 360 Q860 390 800 380 Q760 360 750 320 Z"
                  fill="#E0E7FF"
                  stroke="#C7D2FE"
                  strokeWidth="2"
                />
              </svg>

              {/* Interactive Pins */}
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  className="absolute w-6 h-6 cursor-pointer"
                  style={{
                    left: `${testimonial.location.x}%`,
                    top: `${testimonial.location.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedPin(testimonial.id)}
                >
                  <motion.div
                    className={`w-full h-full rounded-full shadow-lg relative transition-colors duration-300 ${
                      selectedPin === testimonial.id ? 'bg-purple-600' : 'bg-pink-500'
                    }`}
                    animate={{
                      scale: selectedPin === testimonial.id ? [1, 1.3, 1] : [1, 1.1, 1],
                      boxShadow: selectedPin === testimonial.id 
                        ? ['0 0 0 0 rgba(147, 51, 234, 0.7)', '0 0 0 10px rgba(147, 51, 234, 0)', '0 0 0 0 rgba(147, 51, 234, 0)']
                        : ['0 0 0 0 rgba(236, 72, 153, 0.7)', '0 0 0 10px rgba(236, 72, 153, 0)', '0 0 0 0 rgba(236, 72, 153, 0)']
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="absolute inset-0 bg-white rounded-full m-1"></div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomerVoices;