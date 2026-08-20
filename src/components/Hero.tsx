import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaInstagram, FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="pt-32 pb-20 px-6 bg-gradient-to-b from-red-950/40 via-black to-black min-h-screen relative overflow-hidden">
      {/* Watermark Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-0 text-9xl font-black text-red-900/5 -rotate-12 whitespace-nowrap">
          SHEFIN ROSHAN
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl italic text-gray-400 font-light"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Hello, I'm
          </motion.p>
          
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-6xl lg:text-7xl font-black leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            <span className="block">SHEFIN</span>
            <span className="block text-red-600">ROSHAN</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-3 pt-4"
          >
            <p className="text-red-600 font-black text-lg tracking-wider">
              ENTREPRENEUR • FOUNDER OF SXR
            </p>
            <p className="text-red-500 font-bold text-lg tracking-wide">
              TECHNOLOGY & CYBERSECURITY • CREATIVE PROFESSIONAL
            </p>
            <p className="text-red-500/80 font-bold text-sm tracking-wide">
              BCA • DIGITAL BRANDING SPECIALIST
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-base leading-relaxed max-w-lg pt-4"
          >
            A young entrepreneur with a passion for building brands, creating digital experiences, and exploring new opportunities. 
            Combining technology, creativity, business, and luxury to create something meaningful.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 pt-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, backgroundColor: '#dc2626' }}
              className="px-8 py-3 border-2 border-red-600 text-red-600 font-black tracking-wider rounded transition-all inline-block"
            >
              GET IN TOUCH →
            </motion.a>
            <motion.a
              href="/cv.pdf"
              whileHover={{ scale: 1.05 }}
              className="px-8 py-3 bg-red-600 text-white font-black tracking-wider rounded transition-all hover:bg-red-700 inline-flex items-center gap-2"
            >
              📄 DOWNLOAD CV
            </motion.a>
          </motion.div>

          {/* Social Links - Bottom */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 pt-6"
          >
            <motion.a
              href="mailto:contact@shefinxroshan.com"
              whileHover={{ scale: 1.2 }}
              className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 text-gray-400 rounded-full hover:border-red-600 hover:text-red-600 transition-all text-lg"
              title="Email"
            >
              <FaEnvelope />
            </motion.a>
            <motion.a
              href="https://instagram.com/shefinxroshan"
              whileHover={{ scale: 1.2 }}
              className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 text-gray-400 rounded-full hover:border-red-600 hover:text-red-600 transition-all text-lg"
              title="Instagram"
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://github.com/shefinxroshan"
              whileHover={{ scale: 1.2 }}
              className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 text-gray-400 rounded-full hover:border-red-600 hover:text-red-600 transition-all text-lg"
              title="GitHub"
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/shefinxroshan"
              whileHover={{ scale: 1.2 }}
              className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 text-gray-400 rounded-full hover:border-red-600 hover:text-red-600 transition-all text-lg"
              title="LinkedIn"
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="/cv.pdf"
              whileHover={{ scale: 1.2 }}
              className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 text-gray-400 rounded-full hover:border-red-600 hover:text-red-600 transition-all text-lg"
              title="CV"
            >
              <FaFileAlt />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side - Image & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="relative">
            {/* Main Image */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative mb-8"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/30 to-transparent rounded-lg blur-3xl"></div>
              <img
                src="/images/hero-portrait.jpg"
                alt="Shefin X Roshan"
                className="w-full aspect-square object-cover rounded-lg border-4 border-red-600 shadow-2xl"
              />
            </motion.div>

            {/* Name Card - Top Right */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-4 -right-8 bg-gradient-to-br from-red-600 to-red-700 border-4 border-white p-6 rounded-lg shadow-2xl w-72"
            >
              <div className="text-center">
                <p className="text-white font-black text-3xl mb-1">SHEFIN</p>
                <p className="text-white/90 font-bold text-lg tracking-widest">Entrepreneur & Creator</p>
              </div>
            </motion.div>

            {/* Stats Box - Bottom Right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -bottom-16 -right-12 space-y-4"
            >
              <div className="bg-black border-4 border-red-600 p-6 rounded-lg text-center w-48">
                <p className="text-red-600 font-black text-5xl mb-2">BCA</p>
                <p className="text-white font-bold text-sm">Student • Entrepreneur</p>
                <p className="text-gray-400 text-xs mt-2 leading-tight">
                  Technology • Cybersecurity • Design
                </p>
              </div>

              <div className="bg-black border-4 border-red-600 p-6 rounded-lg text-center w-48 ml-auto">
                <p className="text-red-600 font-black text-5xl mb-2">4+</p>
                <p className="text-white font-bold text-sm">FEATURED PROJECTS</p>
                <p className="text-gray-400 text-xs mt-2">And more in development</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
