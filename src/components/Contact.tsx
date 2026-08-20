import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaInstagram, FaLinkedin, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-primary">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-accent text-center"
        >
          Get In Touch
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-1 w-20 bg-accent mb-12 mx-auto"
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-accent text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Email</h3>
                <a href="mailto:contact@shefinxroshan.com" className="text-text/80 hover:text-accent transition-colors">
                  contact@shefinxroshan.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhone className="text-accent text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Phone</h3>
                <a href="tel:+919876543210" className="text-text/80 hover:text-accent transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaInstagram className="text-accent text-2xl mt-1" />
              <div>
                <h3 className="text-xl font-bold text-accent mb-2">Social</h3>
                <div className="space-y-2">
                  <a href="https://instagram.com/shefinxroshan" className="block text-text/80 hover:text-accent transition-colors">
                    @shefinxroshan (Instagram)
                  </a>
                  <a href="https://facebook.com/shefinxroshan" className="block text-text/80 hover:text-accent transition-colors">
                    Shefin X Roshan (Facebook)
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block text-text font-semibold mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-secondary border border-accent/20 text-text rounded-lg focus:border-accent focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-text font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-secondary border border-accent/20 text-text rounded-lg focus:border-accent focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-text font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 bg-secondary border border-accent/20 text-text rounded-lg focus:border-accent focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#ffd700', color: '#1a1a1a' }}
              type="submit"
              className="w-full px-6 py-3 border-2 border-accent text-accent font-bold rounded transition-all"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
