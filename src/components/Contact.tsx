import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-b from-black to-red-950/20">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl lg:text-6xl font-black mb-4 text-white text-center"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          GET IN TOUCH
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          className="h-1 w-24 bg-red-600 mb-16 mx-auto"
        />

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 flex items-center justify-center bg-red-600 rounded-full flex-shrink-0 text-white text-2xl">
                <FaPhone />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white mb-2">PHONE</h3>
                <a href="tel:+919876543210" className="text-gray-400 hover:text-red-600 transition-colors text-lg">
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-16 h-16 flex items-center justify-center bg-red-600 rounded-full flex-shrink-0 text-white text-2xl">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white mb-2">EMAIL</h3>
                <a href="mailto:contact@shefinxroshan.com" className="text-gray-400 hover:text-red-600 transition-colors text-lg">
                  contact@shefinxroshan.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-16 h-16 flex items-center justify-center bg-red-600 rounded-full flex-shrink-0 text-white text-2xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white mb-2">LOCATION</h3>
                <p className="text-gray-400 text-lg">India</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-white mb-6">FOLLOW ME</h3>
              <div className="flex gap-4">
                <motion.a
                  href="https://instagram.com/shefinxroshan"
                  whileHover={{ scale: 1.2, backgroundColor: '#dc2626' }}
                  className="w-14 h-14 flex items-center justify-center bg-gray-900 border-2 border-red-600 text-red-600 rounded transition-all text-xl"
                >
                  <FaInstagram />
                </motion.a>
                <motion.a
                  href="https://facebook.com/shefinxroshan"
                  whileHover={{ scale: 1.2, backgroundColor: '#dc2626' }}
                  className="w-14 h-14 flex items-center justify-center bg-gray-900 border-2 border-red-600 text-red-600 rounded transition-all text-xl"
                >
                  <FaFacebook />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/shefinxroshan"
                  whileHover={{ scale: 1.2, backgroundColor: '#dc2626' }}
                  className="w-14 h-14 flex items-center justify-center bg-gray-900 border-2 border-red-600 text-red-600 rounded transition-all text-xl"
                >
                  <FaLinkedin />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-gray-900/30 p-8 rounded-lg border-2 border-gray-800 hover:border-red-600 transition-all"
          >
            <div>
              <label className="block text-white font-black mb-3 text-lg">FULL NAME</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-3 bg-black border-2 border-gray-700 text-white rounded focus:border-red-600 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-white font-black mb-3 text-lg">EMAIL</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-3 bg-black border-2 border-gray-700 text-white rounded focus:border-red-600 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-white font-black mb-3 text-lg">MESSAGE</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-6 py-3 bg-black border-2 border-gray-700 text-white rounded focus:border-red-600 focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#991b1b' }}
              type="submit"
              className="w-full px-6 py-4 bg-red-600 text-white font-black text-lg rounded transition-all hover:bg-red-700"
            >
              {submitted ? '✓ MESSAGE SENT!' : 'SEND MESSAGE'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
