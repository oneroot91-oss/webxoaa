import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'SXR Brand Identity',
      description: 'Personal brand combining luxury, creativity, technology, and lifestyle. Modern premium identity with focus on quality and innovation.',
      tags: ['Branding', 'Design', 'Digital'],
      links: { demo: '#', github: '#' },
    },
    {
      title: 'Digital Marketing Solutions',
      description: 'End-to-end digital branding and content creation services for businesses and entrepreneurs.',
      tags: ['Marketing', 'Design', 'Social Media'],
      links: { demo: '#', github: '#' },
    },
    {
      title: 'Web Applications',
      description: 'Custom web development solutions leveraging modern technologies and best practices.',
      tags: ['Web Dev', 'Technology', 'Application'],
      links: { demo: '#', github: '#' },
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="py-20 px-6 bg-secondary">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-accent"
        >
          Featured Projects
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
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="p-6 bg-primary rounded-lg border border-accent/20 hover:border-accent/50 transition-all"
            >
              <h3 className="text-2xl font-bold text-accent mb-3">{project.title}</h3>
              <p className="text-text/80 mb-6 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-secondary border border-accent/30 text-text/80 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <motion.a
                  href={project.links.demo}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 bg-accent text-primary font-bold rounded transition-all hover:scale-105"
                >
                  <FaExternalLinkAlt /> Demo
                </motion.a>
                <motion.a
                  href={project.links.github}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 border border-accent text-accent font-bold rounded transition-all hover:bg-accent/10"
                >
                  <FaGithub /> Code
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
