import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebook, FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="pt-32 pb-20 px-6 bg-gradient-to-b from-red-950 via-black to-black min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-red-600 font-bold text-lg tracking-widest mb-4"
            >
              Welcome to my portfolio
            </motion.p>
            
            <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-4">
              <span className="block">Hello, I'm</span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="block text-red-600 drop-shadow-lg"
              >
                SHEFIN
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="block text-red-600 drop-shadow-lg"
              >
                ROSHAN
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <p className="text-red-500 font-bold text-lg mb-4 tracking-widest">
              BCA • ENTREPRENEUR • FOUNDER OF SXR
            </p>
            <p className="text-red-500 font-bold text-base mb-6 tracking-wide">
              TECHNOLOGY & CYBERSECURITY • CREATIVE PROFESSIONAL
            </p>
            <p className="text-gray-300 text-lg leading-relaxed max-w-lg mb-8">
              A young entrepreneur with a passion for building brands, creating digital experiences, and exploring new opportunities. 
              Combining technology, creativity, business, and luxury to create something meaningful.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-6 mb-8"
          >
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05, backgroundColor: '#dc2626', color: '#fff' }}
              className="px-8 py-3 border-2 border-red-600 text-red-600 font-black tracking-wider rounded transition-all"
            >
              GET IN TOUCH
            </motion.a>
            <motion.a
              href="/cv.pdf"
              whileHover={{ scale: 1.05 }}
              className="px-8 py-3 bg-red-600 text-white font-black tracking-wider rounded transition-all hover:bg-red-700"
            >
              DOWNLOAD CV
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4"
          >
            <motion.a
              href="https://instagram.com/shefinxroshan"
              whileHover={{ scale: 1.3, color: '#dc2626' }}
              className="w-12 h-12 flex items-center justify-center border-2 border-red-600 text-red-600 rounded-full hover:text-red-600 transition-all text-lg"
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://facebook.com/shefinxroshan"
              whileHover={{ scale: 1.3, color: '#dc2626' }}
              className="w-12 h-12 flex items-center justify-center border-2 border-red-600 text-red-600 rounded-full hover:text-red-600 transition-all text-lg"
            >
              <FaFacebook />
            </motion.a>
            <motion.a
              href="mailto:contact@shefinxroshan.com"
              whileHover={{ scale: 1.3, color: '#dc2626' }}
              className="w-12 h-12 flex items-center justify-center border-2 border-red-600 text-red-600 rounded-full hover:text-red-600 transition-all text-lg"
            >
              <FaEnvelope />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right - Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square">
            {/* Glow Effect Background */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-lg blur-3xl"></div>
            
            {/* Image Container */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-full h-full"
            >
              <img
                src="/images/hero-portrait.jpg"
                alt="Shefin X Roshan"
                className="w-full h-full object-cover rounded-lg border-4 border-red-600 shadow-2xl"
              />
            </motion.div>

            {/* Side Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-12 -left-8 bg-black border-4 border-red-600 p-4 rounded-lg shadow-2xl w-64"
            >
              <div className="text-center">
                <p className="text-red-600 font-black text-4xl mb-2">BCA</p>
                <p className="text-white font-bold text-sm">Computer Applications</p>
                <p className="text-gray-400 text-xs mt-2">Technology • Entrepreneurship • Design</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <FaArrowDown className="text-red-600 text-2xl" />
      </motion.div>
    </section>
  );
};

export default Hero;
