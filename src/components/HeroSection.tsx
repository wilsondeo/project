import { useState, useEffect } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";


const navigation = [
  { name: "Home", href: "#home" },
  { name: "Company", href: "#company" },
  { name: "Services", href: "#services" },
  { name: "Demos", href: "#demos" },
  { name: "Blogs", href: "#blogs" },
  { name: "Resources", href: "#resources" },
  { name: "Contact Us", href: "#contact" },
  { name: "Career", href: "#career" },
];

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Navbar */}
      <header

        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "shadow-sm backdrop-blur-md" : "bg-transparent"
          }`}
        style={{
          backgroundColor: scrolled ? "#6d4f664d" : "transparent",
        }}
      >
        <nav
          aria-label="Global"
          className="flex items-center justify-between px-3 sm:px-6 lg:pl-8 lg:pr-0  "
        >
          {/* Left Logo */}
          <div className="flex lg:flex-[2_1_0%] lg:justify-center lg:justify-around overflow-hidden">
            <a href="#home" className="transition-all duration-300 block max-w-[200px] sm:max-w-[240px] lg:max-w-[300px]">
              <span className="sr-only">My Company</span>

              {/* Light mode logo */}
              <img
                alt="Logo"
                src="https://hexalearn.com/wp-content/uploads/2025/08/Hexalearn_-logo_1.png"
                className={`transition-all duration-300 w-full h-auto ${scrolled ? "max-h-16 sm:max-h-20 lg:max-h-20" : "max-h-20 sm:max-h-24 lg:max-h-32"
                  } dark:hidden`}
              />

              {/* Dark mode logo */}
              <img
                alt="Logo"
                src="https://hexalearn.com/wp-content/uploads/2025/08/Hexalearn_-logo_1.png"
                className={`transition-all duration-300 hidden dark:block w-full h-auto ${scrolled ? "max-h-16 sm:max-h-20 lg:max-h-20" : "max-h-20 sm:max-h-24 lg:max-h-32"
                  }`}
              />
            </a>
          </div>


          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`inline-flex items-center justify-center rounded-md p-2 ${scrolled ? "text-white" : "text-black dark:text-gray-200"
                }`}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          {/* Desktop navigation */}
          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`relative text-lg font-normal ${scrolled ? "text-white" : "text-black"
                  } ${window.location.hash === item.href
                    ? "text-[#5B0FBA] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[#5B0FBA]"
                    : "after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#5B0FBA] after:transition-all after:duration-300 hover:after:w-full hover:text-[#5B0FBA]"
                  }`}
                onClick={(e) => {
                  e.preventDefault();
                  const section = document.querySelector(item.href);
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                    window.history.pushState(null, "", item.href);
                  }
                }}
              >
                {item.name}
              </a>
            ))}
          </div>


          {/* Reach Us button */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <button
              type="button"
              className={`font-medium rounded-l-full text-md px-4 lg:px-8 py-4 focus:ring-4 focus:outline-none ${scrolled
                ? "text-white bg-gradient-to-r from-[#E26785] via-[#D95D90] to-[#C345B0] shadow-[0_4px_20px_#e94070d6]"
                : "text-white bg-gradient-to-r from-[#E26785] via-[#D95D90] to-[#C345B0] shadow-[0_4px_20px_#e94070d6]"
                }`}
            >
              Reach Us
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <Dialog
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
          className="lg:hidden"
        >
          <div className="fixed inset-0 z-50" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-xs p-6 overflow-y-auto bg-white dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <a href="#home" className="-m-1.5 p-1.5">
                <span className="sr-only">My Company</span>
                <img
                  alt="Logo"
                  src="https://hexalearn.com/wp-content/uploads/2025/08/Hexalearn_-logo.png"
                  className="h-7 w-auto dark:hidden"
                />
                <img
                  alt="Logo"
                  src="https://hexalearn.com/wp-content/uploads/2025/08/Hexalearn_-logo.png"
                  className="h-7 w-auto hidden dark:block"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-md p-2 ${scrolled ? "text-white" : "text-black dark:text-gray-200"
                  }`}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-6">
              <div className="space-y-2">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-base font-semibold hover:text-[#5B0FBA] hover:bg-gray-50 dark:hover:bg-white/5 ${scrolled
                      ? "text-white"
                      : "text-black dark:text-white"
                      }`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  className="w-full text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 font-medium rounded-3xl text-base px-5 py-2.5"
                >
                  Reach Us
                </button>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex items-center justify-center min-h-screen pt-20 sm:pt-28 md:pt-32 px-4 sm:px-6 lg:px-8 text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), url('https://hexalearn.com/wp-content/uploads/2025/08/bg_1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-8xl mx-auto">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-6xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight"
          >
            <span className="text-black">Insight, </span>
            <span style={{ color: "#CE4404" }}>Innovation</span>
            <span className="text-black"> & </span>
            <span style={{ color: "#78AD01" }}>Execution</span>
          </motion.h1>

          {/* Services with hover effect */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-5 text-base sm:text-lg md:text-xl lg:text-3xl text-gray-300 flex flex-wrap justify-center gap-2"
          >
            {[
              { text: "eLearning", color: "#70253C" },
              { text: "Multimedia", color: "#7B2349" },
              { text: "Software", color: "#6E2069" },
              { text: "Digital Marketing", color: "#8A48A9" },
              { text: "Testing", color: "#a166bdff" },
            ].map((item, index, arr) => (
              <span key={index} className="flex items-center">
                <span
                  className="cursor-pointer transition-colors duration-300 hover:text-[#5B0FBA]"
                  style={{ color: item.color }}
                >
                  {item.text}
                </span>
                {index < arr.length - 1 && (
                  <span
                    className="mx-2 transition-colors duration-300 hover:text-[#5B0FBA]"
                    style={{ color: item.color }}
                  >
                    |
                  </span>
                )}
              </span>
            ))}
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-8 sm:mt-10 flex justify-center"
          >
            <button
              type="button"
              style={{
                 fontWeight: 500, 
                letterSpacing: "1px",
                color: "#1a1818ff",
                width: "200px",
                padding: "14px 24px",
                borderRadius: "22px",
                border: "none",
                backgroundImage: "linear-gradient(to right, rgb(173, 70, 1), rgba(83, 173, 1, 0.79)), linear-gradient(to right, rgba(173, 1, 1, 0.58), rgba(120, 173, 1, 0.75))",
                backgroundPosition: "22px 0, 22px 100%",
                backgroundRepeat: "no-repeat",
                backgroundSize: "calc(100% - 42px) 2px",
                position: "relative",
                cursor: "pointer",
                textAlign: "center",
                overflow: "hidden",
                display: "inline-block",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#5c5ca1ff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#0e0d0dff")}
            >
              {/* Left border */}
              <span
                style={{
                  content: '""',
                  position: "absolute",
                  width: "24px",
                  top: 0,
                  bottom: 0,
                  left: 0,
                  borderTopLeftRadius: "22px",
                  borderBottomLeftRadius: "22px",
                  border: "2px solid #ad4601ff",
                  borderRightColor: "transparent",
                }}
              ></span>

              {/* Right border */}
              <span
                style={{
                  content: '""',
                  position: "absolute",
                  width: "23px",
                  top: 0,
                  bottom: 0,
                  right: 0,
                  borderTopRightRadius: "22px",
                  borderBottomRightRadius: "22px",
                  border: "2px solid #78AD01",
                  borderLeftColor: "transparent",
                }}
              ></span>

              Lets Get started
            </button>


          </motion.div>
        </div>
      </section>

      {/* (unchanged) */}
    </div>
  );
}
