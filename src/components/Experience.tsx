import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaAward, FaTrophy } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      icon: FaBriefcase,
      type: 'Experience',
      title: 'Founder - SXR',
      company: 'Personal Brand & Ventures',
      duration: '2024 - Present',
      description: 'Building a personal brand and ventures combining luxury, creativity, technology, and lifestyle. Developing digital products.',
    },
    {
      icon: FaBriefcase,
      type: 'Experience',
      title: 'Digital Designer & Developer',
      company: 'Freelance',
      duration: '2023 - Present',
      description: 'Providing web development, graphic design, and digital branding services to startups and entrepreneurs.',
    },
    {
      icon: FaGraduationCap,
      type: 'Education',
      title: 'Bachelor of Computer Applications (BCA)',
      company: 'University/College',
      duration: '2022 - Present',
      description: 'Specializing in Computer Applications, Software Technology, Web Technologies, and Cybersecurity.',
    },
    {
      icon: FaTrophy,
      type: 'Achievement',
      title: 'Technology Innovator',
      company: 'Recognition',
      duration: '2024',
      description: 'Recognized for innovative approach to digital branding and technology solutions.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="experience" className="py-24 px-6 bg-gradient-to-b from-red-950/10 to-black">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          EXPERIENCE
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
          className="space-y-8"
        >
          {experiences.map((exp, i) => {
            const IconComponent = exp.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="flex gap-6 p-6 bg-gray-900/30 border-l-4 border-red-600 rounded-lg hover:bg-gray-900/50 transition-all"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 flex items-center justify-center bg-red-600 rounded-full text-white text-xl">
                    <IconComponent />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <div>
                      <h3 className="text-xl font-black text-white">{exp.title}</h3>
                      <p className="text-red-500 font-bold text-sm">{exp.company}</p>
                    </div>
                    <p className="text-gray-400 font-bold text-sm mt-2 md:mt-0">{exp.duration}</p>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm">{exp.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
