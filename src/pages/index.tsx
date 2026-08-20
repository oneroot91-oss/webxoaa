import React from 'react';
import Head from 'next/head';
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
        <title>Shefin X Roshan | BCA • Entrepreneur • Founder of SXR</title>
        <meta name="description" content="Shefin X Roshan - BCA Student, Entrepreneur, Founder of SXR. Technology, Cybersecurity, Design & Business Professional." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@400;500;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="bg-black text-white min-h-screen">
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
