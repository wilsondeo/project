import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const WhoWeAre = () => {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Bg-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Right Text Section - show first on mobile */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-8"
          >
            <div className=" lg:mb-[15px]">
              <h1 className="text-[40px] lg:mt-[3.5rem] font-semibold text-gray-800 mb-4">
                We solve <span className="text-[#0A42BF]">digital challenges</span>
              </h1>

              <h2 className="text-[28px] font-medium text-black-700 lg:mb-[0.5rem] lg:mt-[0.5rem] md:mb-[0.5rem]">
                Who We are
              </h2>

              <div className="space-y-4 text-[21px] text-black-600">
                <p>
                  HexaLearn stands out as an ISO-certified provider of comprehensive eLearning and software solutions, nestled in India.
                </p>
                <p>
                  Our organization is grounded in the belief that our years of experience and passion for partnering growth makes us the ultimate choice for clients worldwide.
                </p>
                <p>
                  Positioned as a frontrunner among eLearning production companies, we specialize in creating engaging and effective eLearning content. Emphasizing quality, innovation and client satisfaction, we take pride in being your premier choice for eLearning solutions.
                </p>
                <p>Reach out today to elevate your eLearning endeavors with us!</p>
              </div>
            </div>

            {/* Gradient Counters */}
            {/* Gradient Counters */}
            <div className="lg:ml-[-70px] flex gap-10 md:gap-20 justify-start flex-wrap">
              {/* Counter 1 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex gap-6 items-center"
              >
                <div className="relative inline-block">
                  <span
                    className="text-[5rem]  font-extrabold bg-clip-text text-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, #dd1668, #a237b8ff)",
                    }}
                  >
                    <CountUp end={15} duration={2} />
                  </span>
                  <span
                    className="absolute top-4 -right-4 text-2xl font-extrabold bg-clip-text text-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right,  #dd1668, #a237b8ff)",
                    }}
                  >
                    +
                  </span>
                </div>
                <p
                  className="text-lg md:text-xl font-bold leading-tight bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(to right,   #D74362, #bb08dfff)",
                  }}
                >
                  Years in <br /> Business
                </p>
              </motion.div>

              {/* Counter 2 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex gap-6 items-center"
              >
                <div className="relative inline-block">
                  <span
                    className="text-[5rem]  font-extrabold bg-clip-text text-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right,  #dd1668, #a237b8ff)",
                    }}
                  >
                    <CountUp end={120} duration={2} />
                  </span>
                  <span
                    className="absolute top-4 -right-4 text-2xl font-extrabold bg-clip-text text-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, #dd1668, #a237b8ff)",
                    }}
                  >
                    +
                  </span>
                </div>
                <p
                  className="text-lg md:text-xl font-bold leading-tight bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(to right,   #D74362, #bb08dfff)",
                  }}
                >
                  Clients across <br /> sectors
                </p>
              </motion.div>
            </div>

          </motion.div>

          {/* Left Images - show second on mobile */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1 flex lg:justify-start justify-center"
          >
            <div className="relative z-10">
              <img
                src="https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Img-1.png"
                alt="Team collaboration"
                className="w-full   rounded-2xl"
              />
            </div>

            <div className="absolute md:-bottom-4 lg:right-16 md:-bottom-10 md:right-12 lg:z-20 ">
              <img
                src="https://hexalearn.com/internal/redesgin/img/We%20solve%20digital%20challenges/Img-2.png"
                alt="Business meeting"
                className=" object-cover rounded-2xl "
              />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
