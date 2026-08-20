import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'SERVICES', href: '#services' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full bg-black/95 backdrop-blur-md z-50 border-b-2 border-red-600 py-4 px-6"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-black text-white tracking-widest"
        >
          SHEFIN <span className="text-red-600">ROSHAN</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8">
          {menuItems.map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              whileHover={{ color: '#dc2626', scale: 1.05 }}
              className="text-white text-sm font-bold tracking-wide hover:text-red-600 transition-all"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-red-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-black border-t border-red-600 mt-4"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="text-white text-sm font-bold hover:text-red-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
