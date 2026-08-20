import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Shefin X Roshan | Entrepreneur • Designer • Technologist | SXR</title>
        <meta name="description" content="Shefin X Roshan - BCA Student, Entrepreneur, Founder of SXR. Technology, Cybersecurity, Design & Business. Premium Personal Brand." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      
      <div className="bg-black text-white min-h-screen font-sans">
        <Navbar />
        <Hero />
        <Services />
        <Projects />
        <Skills />
        <Experience />
        <Gallery />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
