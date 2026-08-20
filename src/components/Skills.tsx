import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Technology',
      skills: ['Application Development', 'Website Development', 'Cybersecurity', 'Ethical Hacking'],
    },
    {
      category: 'Creative',
      skills: ['Graphic Design', 'Photo Editing', 'Video Editing', 'Digital Branding', 'Social Media Content'],
    },
    {
      category: 'Business',
      skills: ['Entrepreneurship', 'Sales', 'Supplier Management', 'Purchase Management', 'Stock Management', 'Business Development'],
    },
    {
      category: 'Personal Interests',
      skills: ['Cars & Driving', 'Travelling', 'Music', 'Football', 'Luxury Lifestyle'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 px-6 bg-primary">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-accent"
        >
          My Skillset
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-1 w-20 bg-accent mb-12"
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
              className="p-6 bg-secondary rounded-lg border border-accent/20 hover:border-accent/50 transition-all"
            >
              <h3 className="text-2xl font-bold text-accent mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={j}
                    whileHover={{ scale: 1.1, backgroundColor: '#ffd700', color: '#1a1a1a' }}
                    className="px-4 py-2 bg-primary border border-accent/30 text-text rounded-full text-sm font-medium hover:border-accent transition-all cursor-default"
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
