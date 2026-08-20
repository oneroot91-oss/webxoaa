import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-accent/20 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <h3 className="text-3xl font-bold text-accent mb-2">SXR</h3>
            <p className="text-text/70 text-sm">
              Built with Vision.<br />
              Designed with Purpose.<br />
              Driven by Ambition.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-accent font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-text/70 text-sm">
              <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-accent transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-accent transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-accent font-bold mb-4">Connect</h4>
            <div className="space-y-2 text-text/70 text-sm">
              <p><a href="https://instagram.com/shefinxroshan" className="hover:text-accent transition-colors">Instagram</a></p>
              <p><a href="https://facebook.com/shefinxroshan" className="hover:text-accent transition-colors">Facebook</a></p>
              <p><a href="mailto:contact@shefinxroshan.com" className="hover:text-accent transition-colors">Email</a></p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-px bg-accent/20 my-8"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-text/60 text-sm"
        >
          <p>© {currentYear} Shefin X Roshan. All rights reserved.</p>
          <p className="mt-2 text-text/50">SXR • Entrepreneur • Creator • Technologist • Designer</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
