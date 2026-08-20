import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaChartLine, FaShieldAlt, FaVideo, FaCameraRetro } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: FaCode,
      title: 'Web Development',
      description: 'Custom websites and web applications using modern technologies. Full-stack solutions with React, Next.js, and backend integration.',
    },
    {
      icon: FaPalette,
      title: 'Graphic Design',
      description: 'Modern, premium branding and visual designs for businesses, startups, and personal brands with luxury aesthetics.',
    },
    {
      icon: FaVideo,
      title: 'Video Editing',
      description: 'Professional video content creation, editing, post-production, and visual effects for social media and marketing.',
    },
    {
      icon: FaCameraRetro,
      title: 'Photo Editing',
      description: 'Professional image enhancement, retouching, creative compositions, and product photography editing.',
    },
    {
      icon: FaShieldAlt,
      title: 'Cybersecurity',
      description: 'Digital security solutions, ethical hacking, network security, and technology security consulting.',
    },
    {
      icon: FaChartLine,
      title: 'Digital Branding',
      description: 'Complete brand identity development, digital presence strategy, and premium brand positioning.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="py-24 px-6 bg-black border-t-4 border-red-600/30">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          SERVICES
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-1 w-24 bg-red-600 mb-16"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10, borderColor: '#dc2626' }}
                className="p-8 bg-gradient-to-br from-gray-900/50 to-black border-2 border-gray-800/50 rounded-lg hover:border-red-600 transition-all group"
              >
                <motion.div
                  whileHover={{ scale: 1.2, color: '#dc2626' }}
                  className="text-5xl text-red-600 mb-6 transition-colors"
                >
                  <IconComponent />
                </motion.div>
                <h3 className="text-2xl font-black text-white mb-4 group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
