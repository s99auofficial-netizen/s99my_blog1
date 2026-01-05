import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import GameCategories from './components/GameCategories';
import LiveTransaction from './components/LiveTransaction';
import Promotions from './components/Promotions';
import Testimonials from './components/Testimonials';
import HowToPlay from './components/HowToPlay';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white font-['Inter']">
      <Navbar scrolled={scrolled} />
      <Hero />
      <Features />
      <GameCategories />
      <LiveTransaction />
      <Promotions />
      <Testimonials />
      <HowToPlay />
      <FAQ />
      <Footer />
    </main>
  );
};

export default HomePage;