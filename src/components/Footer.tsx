import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-4 border-red-600 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <h3 className="text-4xl font-black text-white mb-4">SXR</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Shefin X Roshan<br />
              Entrepreneur • Creator • Technologist • Designer<br />
              <span className="text-red-600 font-bold">Built with Vision. Designed with Purpose. Driven by Ambition.</span>
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-black mb-6 text-lg">QUICK LINKS</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#hero" className="hover:text-red-600 transition-colors font-bold">Home</a></li>
              <li><a href="#services" className="hover:text-red-600 transition-colors font-bold">Services</a></li>
              <li><a href="#projects" className="hover:text-red-600 transition-colors font-bold">Projects</a></li>
              <li><a href="#skills" className="hover:text-red-600 transition-colors font-bold">Skills</a></li>
              <li><a href="#contact" className="hover:text-red-600 transition-colors font-bold">Contact</a></li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-black mb-6 text-lg">CONNECT</h4>
            <div className="space-y-3 text-gray-400">
              <p><a href="https://instagram.com/shefinxroshan" className="hover:text-red-600 transition-colors font-bold">Instagram</a></p>
              <p><a href="https://facebook.com/shefinxroshan" className="hover:text-red-600 transition-colors font-bold">Facebook</a></p>
              <p><a href="mailto:contact@shefinxroshan.com" className="hover:text-red-600 transition-colors font-bold">Email</a></p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-1 bg-red-600 my-8"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center"
        >
          <p className="text-gray-400 font-bold mb-2">
            © {currentYear} SHEFIN X ROSHAN. All rights reserved. | SXR
          </p>
          <p className="text-gray-600 text-sm">
            Think Different • Learn Continuously • Build Fearlessly • Create Beautifully • Dream Bigger
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
