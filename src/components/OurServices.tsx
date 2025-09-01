import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const OurServices = () => {
  const [focusedCard, setFocusedCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const services = [
    {
      title: "eLearning",
      description: "Custom eLearning solutions",
      icon: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Icon-1.png",
      image: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Img-1.png",
    },
    {
      title: "Multimedia",
      description: "Rich multimedia content",
      icon: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Icon-2.png",
      image: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Img-2-1.png",
    },
    {
      title: "Software",
      description: "Custom software development",
      icon: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Icon-3.png",
      image: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Img-3-1.png",
    },
    {
      title: "Digital Marketing",
      description: "Complete digital marketing solutions",
      icon: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Icon-4.png",
      image: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Img-4-1.png",
    },
    {
      title: "Testing",
      description: "Quality assurance and testing",
      icon: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Icon-5.png",
      image: "https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Img-5-1.png",
    },
  ];

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto-switch cards only on desktop
  useEffect(() => {
    if (!isMobile) {
      const interval = setInterval(() => {
        setFocusedCard((prev) => (prev + 1) % services.length);
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [isMobile, services.length]);

  return (
    <section
      className="py-20"
      style={{
        backgroundImage:
          "url('https://hexalearn.com/internal/redesgin/img/What%20We%20Do/Bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our Best <span className="text-[#9943CB]">Services</span>
          </h2>
          <p className="text-gray-800 text-center font-medium text-xl max-w-3xl mx-auto">
            HexaLearn offers a wide range of eLearning services related to the
            distinctive needs of the organizations. Our effective and
            "fit-and-finish" eLearning solutions includes all the phases of
            training conceptualization, as well as final deployment. We focus on
            maximizing learner engagement, retention, and performance through
            innovative learning experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          className={`flex ${
            isMobile ? "flex-col gap-6" : "justify-center gap-8"
          }`}
        >
          {services.map((service, index) => {
            if (isMobile) {
              // Mobile layout
              return (
                <div
                  key={service.title}
                  className="relative overflow-hidden rounded-3xl shadow-2xl w-full h-80"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="lg:w-20 lg:h-20 md:w-10 md:h-10 mb-3"
                    />
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full text-sm transition-colors duration-300">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            // Desktop layout
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onClick={() => setFocusedCard(index)}
                className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000 cursor-pointer ${
                  focusedCard === index ? "w-[640px] h-80" : "w-44 h-80"
                }`}
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="lg:w-20 lg:h-20 md:w-10 md:h-10 mb-3"
                  />

                  {/* Show only title when collapsed */}
                  {focusedCard !== index && (
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  )}

                  {/* Expanded: title + button side by side */}
                  {focusedCard === index && (
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full text-sm transition-colors duration-300"
                      >
                        Read More
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
