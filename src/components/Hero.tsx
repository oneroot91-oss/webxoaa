import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowDown, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-accent">Shefin</span> X <span className="text-accent">Roshan</span>
          </h1>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-1 w-32 bg-accent mx-auto mb-8"
          />
          
          <div className="text-xl md:text-2xl text-text/80 mb-8">
            <p className="mb-4">BCA • Entrepreneur • Founder of SXR</p>
            <p className="text-accent font-semibold">
              Technology & Cybersecurity | Creative Professional
            </p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg text-text/70 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            A young entrepreneur with a passion for building brands, creating digital experiences, and exploring new opportunities. 
            Combining technology, creativity, business, and luxury to create something meaningful.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-6 justify-center mb-12"
          >
            <motion.a
              href="https://instagram.com/shefinxroshan"
              whileHover={{ scale: 1.2, color: '#ffd700' }}
              className="text-text hover:text-accent transition-all text-2xl"
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/shefinxroshan"
              whileHover={{ scale: 1.2, color: '#ffd700' }}
              className="text-text hover:text-accent transition-all text-2xl"
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="https://github.com/shefinxroshan"
              whileHover={{ scale: 1.2, color: '#ffd700' }}
              className="text-text hover:text-accent transition-all text-2xl"
            >
              <FaGithub />
            </motion.a>
          </motion.div>

          {/* CTA Button */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: '#ffd700', color: '#1a1a1a' }}
            className="inline-block px-8 py-3 border-2 border-accent text-accent font-bold rounded transition-all"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <FaArrowDown className="text-accent text-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
