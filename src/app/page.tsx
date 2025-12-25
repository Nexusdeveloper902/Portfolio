'use client';

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import LudexShowcase from '@/components/LudexShowcase';
import SonomatchShowcase from '@/components/SonomatchShowcase';
import LightningProjects from '@/components/LightningProjects';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <div id="projects">
        <LudexShowcase />
        <SonomatchShowcase />
      </div>
      <div id="lightning">
        <LightningProjects />
      </div>
      <Footer />
    </main>
  );
}
