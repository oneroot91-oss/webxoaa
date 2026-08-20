import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const galleryItems = [
    { title: 'Portfolio Work', category: 'Design', image: '/images/gallery-1.jpg' },
    { title: 'Brand Identity', category: 'Branding', image: '/images/gallery-2.jpg' },
    { title: 'Web Projects', category: 'Development', image: '/images/gallery-3.jpg' },
    { title: 'Creative Design', category: 'Design', image: '/images/gallery-4.jpg' },
    { title: 'Photography', category: 'Photography', image: '/images/gallery-5.jpg' },
    { title: 'Video Content', category: 'Production', image: '/images/gallery-6.jpg' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section id="gallery" className="py-24 px-6 bg-black border-t-4 border-red-600">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white"
        >
          GALLERY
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
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer border-2 border-gray-800 hover:border-red-600 transition-all"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              </div>

              {/* Info Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex flex-col justify-end p-6"
              >
                <h3 className="text-xl font-black text-white">{item.title}</h3>
                <p className="text-red-500 font-bold text-sm">{item.category}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
