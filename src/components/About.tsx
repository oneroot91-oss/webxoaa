import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const sections = [
    {
      title: 'About Me',
      content: 'Passionate about technology, entrepreneurship, creativity, luxury, automobiles, travel, music, and football. I enjoy learning new technologies, creating digital products, developing applications and websites, designing visuals, and building strong brands.',
    },
    {
      title: 'Education',
      content: 'Bachelor of Computer Applications (BCA) with foundation in Computer Applications, Software & Technology, Web Technologies, Application Development, Cybersecurity, and Problem Solving.',
    },
    {
      title: 'Business & Entrepreneurship',
      content: 'Founder of SXR - a personal brand representing vision for combining Luxury • Creativity • Technology • Lifestyle • Ambition. Built around a modern, premium identity with focus on creativity, quality, and innovation.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 px-6 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-accent"
        >
          About Me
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
          className="grid md:grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {sections.map((section, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-6 bg-primary rounded-lg border border-accent/20 hover:border-accent/50 transition-all"
            >
              <h3 className="text-xl font-bold text-accent mb-4">{section.title}</h3>
              <p className="text-text/80 leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-8 bg-primary rounded-lg border border-accent/20"
        >
          <h3 className="text-2xl font-bold text-accent mb-6">My Philosophy</h3>
          <div className="grid md:grid-cols-2 gap-4 text-lg">
            <p className="text-text/90"><span className="text-accent font-bold">Think Different.</span></p>
            <p className="text-text/90"><span className="text-accent font-bold">Learn Continuously.</span></p>
            <p className="text-text/90"><span className="text-accent font-bold">Build Fearlessly.</span></p>
            <p className="text-text/90"><span className="text-accent font-bold">Create Beautifully.</span></p>
            <p className="text-text/90"><span className="text-accent font-bold">Dream Bigger.</span></p>
            <p className="text-text/90 text-sm italic">Success comes from curiosity, consistency, creativity, discipline, and courage.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
