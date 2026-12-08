import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ProcessTeaser from '../components/ProcessTeaser';
import LookbookTeaser from '../components/LookbookTeaser';
import QuoteSection from '../components/QuoteSection';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ProcessTeaser />
      <LookbookTeaser />
      <QuoteSection />
      <ContactSection />
    </>
  );
}