import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0a0c2d] to-[#3b0a45] text-white pt-28 pb-0 relative">
      {/* Floating Logo */}
      <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-xl px-16 py-2 flex items-center">
        <img
          src="https://hexalearn.com/wp-content/uploads/2025/08/Hexalearn_-logo.png"
          alt="HexaLearn Logo"
          className="h-16 w-auto"
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          {/* Offices */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6">Offices</h3>
            <ul className="space-y-4 text-gray-200">
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <span className="text-pink-400">📍</span>
                <span>India</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <span className="text-pink-400">📍</span>
                <span>Dubai</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <span className="text-pink-400">📍</span>
                <span>USA</span>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6">Contact</h3>
            <div className="space-y-3 text-gray-300">
              <div>✉️ contact-use@hexalearn.com</div>
              <div>📞 +91-674-2596874</div>
              <div>📱 +91-9938339054</div>
            </div>
            <div className="mt-4 text-sm text-gray-400">
              Working hours: <br /> Mon-Fri: 10:00 AM – 07:00 PM
            </div>
            <div className="flex justify-center md:justify-start space-x-5 mt-5 text-xl text-gray-300">
              <a href="#">in</a>
              <a href="#">f</a>
              <a href="#">🐦</a>
              <a href="#">▶️</a>
              <a href="#">📷</a>
            </div>
          </motion.div>

          {/* Security & Certification */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6">
              Security & Certification
            </h3>
            {/* Comodo */}
            <div className="flex justify-center md:justify-start mb-6">
              <img
                src="https://hexalearn.com/wp-content/uploads/2019/06/comodo-SSL-logo.png"
                alt="Comodo Secure"
                className="h-20 object-contain"
              />
            </div>
            {/* ISO Logos */}
            <div className="flex justify-center md:justify-start space-x-6">
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/ISO-logo-9001-2015-1.png"
                alt="ISO"
                className="h-16 object-contain"
              />
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/iso_27001_2022.png"
                alt="ISO/IEC"
                className="h-16 object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className=" border-t border-gray-700 mt-10 py-6" style={{
                    backgroundImage: "linear-gradient(to right, #9440bbff, #2a16ddff)"
                  }}>
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 space-y-4 md:space-y-0">
          <div>
            Copyright © 2011-2025 HexaLearn – All Rights Reserved
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Contact Us</a>
            <a href="#" className="hover:text-white">Disclaimer</a>
            <a href="#" className="hover:text-white">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
