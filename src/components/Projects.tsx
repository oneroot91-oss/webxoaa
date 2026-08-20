import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'SXR Brand Identity',
      description: 'Personal brand website combining luxury, creativity, technology, and lifestyle. Modern premium portfolio showcasing entrepreneurial vision.',
      tags: ['Branding', 'Web Design', 'UX/UI'],
      image: '/images/project-1.jpg',
      links: { demo: '#', github: '#' },
    },
    {
      title: 'Digital Marketing Platform',
      description: 'End-to-end digital branding and content creation solutions for businesses and entrepreneurs. Full-stack implementation.',
      tags: ['Marketing', 'Design', 'Development'],
      image: '/images/project-2.jpg',
      links: { demo: '#', github: '#' },
    },
    {
      title: 'Cybersecurity Dashboard',
      description: 'Advanced security monitoring and threat detection system. Real-time analytics and reporting for network security.',
      tags: ['Cybersecurity', 'Dashboard', 'Analytics'],
      image: '/images/project-3.jpg',
      links: { demo: '#', github: '#' },
    },
    {
      title: 'E-Commerce Solution',
      description: 'Full-featured e-commerce platform with payment integration, inventory management, and customer analytics.',
      tags: ['E-Commerce', 'Web Dev', 'Database'],
      image: '/images/project-4.jpg',
      links: { demo: '#', github: '#' },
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
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-black to-red-950/20">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white"
        >
          PROJECTS
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-2 w-32 bg-red-600 mb-16"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid lg:grid-cols-2 gap-12"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-black border-2 border-gray-800 rounded-lg overflow-hidden hover:border-red-600 transition-all group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-red-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 bg-red-600/20 border border-red-600/50 text-red-400 rounded text-sm font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.links.demo}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white font-black rounded transition-all hover:bg-red-700"
                  >
                    <FaExternalLinkAlt /> Demo
                  </motion.a>
                  <motion.a
                    href={project.links.github}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-6 py-2 border-2 border-red-600 text-red-600 font-black rounded transition-all hover:bg-red-600/10"
                  >
                    <FaGithub /> Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
