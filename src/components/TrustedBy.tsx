import React from 'react';
import { motion } from 'framer-motion';

const TrustedBy = () => {
  const companies = [
    { name: 'Google', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-1.png' },
    { name: 'Amazon', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-2.png' },
    { name: 'DXC Technology', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-3.png' },
    { name: 'Maersk', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-4.png' },
    { name: 'IKEA', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-6.png' },
    { name: 'Citi', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-5.png' },
    { name: 'Google', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-1.png' },
    { name: 'Amazon', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-2.png' },
    { name: 'DXC Technology', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-3.png' },
    { name: 'Maersk', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-4.png' },
    { name: 'IKEA', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-6.png' },
    { name: 'Citi', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-5.png' },
    { name: 'Google', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-1.png' },
    { name: 'Amazon', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-2.png' },
    { name: 'DXC Technology', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-3.png' },
    { name: 'Maersk', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-4.png' },
    { name: 'IKEA', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-6.png' },
    { name: 'Citi', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-5.png' },
    { name: 'Google', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-1.png' },
    { name: 'Amazon', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-2.png' },
    { name: 'DXC Technology', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-3.png' },
    { name: 'Maersk', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-4.png' },
    { name: 'IKEA', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-6.png' },
    { name: 'Citi', logo: 'https://hexalearn.com/internal/redesgin/img/clintelogo/Logo-5.png' },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-purple-900 to-purple-700" style={{
        backgroundImage:
          "url('https://hexalearn.com/internal/redesgin/img/Client/Bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      {/* Removed left/right padding, full-width */}
      <div className="w-full">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mb-12"
        >
          Trusted by <span className="text-white-400  sm:text-3xl font-extrabold lg:text-4xl ">leading organizations</span>
        </motion.h2>

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex space-x-8 sm:space-x-12 lg:space-x-8 items-center"
          >
            {[...companies, ...companies].map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-3 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl  min-w-[120px] sm:min-w-[160px] lg:min-w-[200px] flex items-center justify-center"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className=" sm:h-8 lg:h-32 lg:max-w-[200px] sm:max-w-[140px] lg:max-w-[200px] object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
