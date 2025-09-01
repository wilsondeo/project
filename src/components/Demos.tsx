import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Demos = () => {
  const demos = [
    {
      title: "Diversity Equity Inclusion",
      description:
        "Lorem ipsum has been the industry's standard dummy text ever since the 1500s...",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      color: "from-purple-600 to-pink-600",
    },
    {
      title: "AI in Learning",
      description:
        "Lorem ipsum has been the industry's standard dummy text ever since the 1500s...",
      image:
        "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg",
      color: "from-blue-600 to-purple-600",
    },
     {
      title: "Diversity Equity Inclusion",
      description:
        "Lorem ipsum has been the industry's standard dummy text ever since the 1500s...",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      color: "from-purple-600 to-pink-600",
    },
    {
      title: "AI in Learning",
      description:
        "Lorem ipsum has been the industry's standard dummy text ever since the 1500s...",
      image:
        "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg",
      color: "from-blue-600 to-purple-600",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 to-pink-900 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
            Demos
          </h2>
          <p className="text-gray-200 max-w-3xl md:max-w-4xl mx-auto text-sm md:text-base">
            Welcome to HexaLearn’s eLearning Demos. At HexaLearn, we are
            committed to revolutionizing eLearning. Explore our cutting-edge
            eLearning demos and experience the future of corporate training.
          </p>
        </motion.div>

        {/* Swiper */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{ prevEl: ".demo-prev", nextEl: ".demo-next" }}
            loop={true}
            className="pb-16"
          >
            {demos.map((demo, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br ${demo.color} shadow-xl md:shadow-2xl flex flex-col md:flex-row h-auto md:h-80`}
                >
                  {/* Left Image Block */}
                  <div className="w-full md:w-1/2 h-48 md:h-full">
                    <img
                      src={demo.image}
                      alt={demo.title}
                      className="w-full h-full object-cover md:rounded-l-3xl"
                    />
                  </div>

                  {/* Right Gradient Block */}
                  <div className="w-full md:w-1/2 p-4 md:p-6 flex flex-col justify-center text-white">
                    <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">
                      {demo.title}
                    </h3>
                    <p className="text-white/90 mb-4 md:mb-6 text-xs md:text-sm">
                      {demo.description}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-gray-900 px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors duration-300 self-start"
                    >
                      View
                    </motion.button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows (centered at bottom) */}
          <div className="flex justify-center gap-6 mt-6 absolute left-1/2 -translate-x-1/2 bottom-0">
            <button className="demo-prev w-10 h-10 bg-white text-gray-700 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100">
              ←
            </button>
            <button className="demo-next w-10 h-10 bg-white text-gray-700 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100">
              →
            </button>
          </div>
        </div>

        {/* Contact */}
        <div className="text-center mt-12">
          <p className="text-gray-200 text-sm md:text-base">
            For quick enquiry, write to us at{" "}
            <span className="bg-pink-500 text-white px-3 md:px-4 py-1 rounded-full text-xs md:text-sm">
              contact-us@hexalearn.com
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Demos;

