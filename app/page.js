'use client';
import React from 'react';

import Hero from '@/components/Hero';
import AboutUs from '@/components/About';
import Features from '@/components/Features';
import Projects from '@/components/Projects';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import PrecisionDifference from '@/components/PD';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
      <main>
        <Hero id="home"/>
        <AboutUs id="about"/>
        <Features id="services"/>
        <PrecisionDifference />
        <Projects id="projects"/>
        <Reviews id="reviews" />
        <Contact id="contact"/>
        <FAQ id="faq"/>
        <CTA id="cta"/>
        <Footer />
      </main>
  );
}
