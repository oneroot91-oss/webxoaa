import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'SERVICES', href: '#services', badge: true },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'HONORS & LEADERSHIP', href: '#experience' },
    { label: 'AWARDS & CERTIFICATIONS', href: '#awards' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full bg-black/98 backdrop-blur-md z-50 border-b border-red-900/50 py-4 px-6"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm font-black text-white tracking-wider flex items-center gap-3"
        >
          <span>SHEFIN ROSHAN</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400 font-normal">BCA • ENTREPRENEUR & FOUNDER</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-6 items-center">
          {menuItems.map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              whileHover={{ color: '#dc2626' }}
              className={`text-xs font-bold tracking-wider transition-all ${
                item.badge
                  ? 'bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700'
                  : 'text-gray-300 hover:text-red-600'
              }`}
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
          className="lg:hidden bg-black border-t border-red-900/50 mt-4"
        >
          <div className="px-6 py-4 flex flex-col gap-3">
            {menuItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className={`text-sm font-bold tracking-wider ${
                  item.badge
                    ? 'bg-red-600 text-white px-4 py-2 rounded-full inline-block w-fit'
                    : 'text-gray-300 hover:text-red-600'
                }`}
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
