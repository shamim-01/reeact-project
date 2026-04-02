import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Services from './components/Services';
import Features from './components/Features';
import Stats from './components/Stats';
import BlogSection from './components/BlogSection';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Clients />
      <Services />
      <Features />
      <Stats />
      <BlogSection />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
