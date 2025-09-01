import React, { useState, useEffect } from "react";
// import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WhoWeAre from "./components/WhoWeAre";
import TrustedBy from "./components/TrustedBy";
import WhyChooseUs from "./components/WhyChooseUs";
import OurServices from "./components/OurServices";
import SectorsWeServe from "./components/SectorsWeServe";
import ReachOut from "./components/ReachOut";
import Demos from "./components/Demos";
import CompanySuccess from "./components/CompanySuccess";
import CustomerVoices from "./components/CustomerVoices";
import Footer from "./components/Footer";
import Why from "./components/Why";

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* <Navbar scrolled={scrolled} /> */}

      <section id="home" >
        <HeroSection />
      </section>

      <section id="company">
        <WhoWeAre />
        <Why />
        <TrustedBy />
        <WhyChooseUs />
      </section>

      <section id="services">
        <OurServices />
        <SectorsWeServe />
      </section>

      <section id="contact">
        <ReachOut />
        <Demos />
        <CompanySuccess />
        <CustomerVoices />
      </section>

      <Footer />
    </div>
  );
}

export default App;
