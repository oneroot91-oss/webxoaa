import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      category: 'TECHNOLOGY',
      skills: ['Application Development', 'Website Development', 'Cybersecurity', 'Ethical Hacking', 'Python', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Database Design'],
      color: 'from-blue-600 to-cyan-600',
    },
    {
      category: 'CREATIVE',
      skills: ['Graphic Design', 'Photo Editing', 'Video Editing', 'Digital Branding', 'UI/UX Design', 'Adobe Suite', 'Figma', 'Animation'],
      color: 'from-purple-600 to-pink-600',
    },
    {
      category: 'BUSINESS',
      skills: ['Entrepreneurship', 'Sales', 'Supplier Management', 'Purchase Management', 'Stock Management', 'Business Development', 'Strategy'],
      color: 'from-green-600 to-emerald-600',
    },
    {
      category: 'INTERESTS & LIFESTYLE',
      skills: ['Cars & Driving', 'Travelling', 'Music', 'Football', 'Luxury Lifestyle', 'Brand Building', 'Photography'],
      color: 'from-red-600 to-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-24 px-6 bg-black border-t-4 border-red-600/30">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          SKILLS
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
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`p-8 bg-gradient-to-br ${category.color} rounded-lg`}
            >
              <h3 className="text-2xl font-black text-white mb-8 tracking-wider">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={j}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
                    className="px-4 py-2 bg-white/10 backdrop-blur text-white rounded-full text-xs font-bold hover:bg-white/20 transition-all cursor-default border border-white/20"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
