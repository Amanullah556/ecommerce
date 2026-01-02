import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter"; // infinite typewriter
// import useTypewriter from "../hooks/useTypewriter"; // ab ye nahi chahiye

const Hero = () => {
  return (
    <section  className="relative w-full min-h-screen bg-white flex items-center overflow-hidden pt-10">
      <div className="w-full flex flex-row items-center justify-between px-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          {/* H1 */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
            NEW COLLECTION OF
          </h1>

          {/* H2 with Infinite Typewriter */}
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mt-1">
            <Typewriter
              words={["Clothes 2026",]}
              loop={0} // infinite
              cursor
              
              typeSpeed={120}
              deleteSpeed={80}
              delaySpeed={1500}
            />
          </h2>

          {/* Paragraph - Teal + Bold */}
          <p className="mt-6 text-teal-700 font-semibold text-lg max-w-md">
            Discover the perfect fusion of luxury and street style. Our
            high-quality outfits are designed for those who value confidence and
            modern fashion.
          </p>

          {/* Button */}
          <button className="mt-8 bg-teal-900 text-white px-10 py-4 rounded-lg font-bold hover:bg-teal-800 transition-all">
            GET STARTED
          </button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-end"
        >
          <img
            src="/Hero.png"
            alt="Hero"
            className="w-[420px] md:w-[520px] object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
