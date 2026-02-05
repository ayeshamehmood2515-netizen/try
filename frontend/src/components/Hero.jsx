import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Sparkles, ChevronDown } from 'lucide-react';
import EditableText from './EditableText';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated cursor follower */}
      <div 
        className="pointer-events-none fixed w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl transition-all duration-300 ease-out z-0"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Small intro */}
          <div className="mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/5 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <EditableText 
                contentKey="hero.badge" 
                defaultValue="Premium Content Creator"
                as="span"
                className="text-sm text-gray-300 font-medium"
              />
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-6 mb-12">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tight animate-slide-up">
              <EditableText 
                contentKey="hero.firstName" 
                defaultValue="AYESHA"
                as="span"
                className="block text-white"
              />
              <EditableText 
                contentKey="hero.lastName" 
                defaultValue="MEHMOOD"
                as="span"
                className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient"
              />
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl animate-slide-up delay-100 leading-relaxed">
              <EditableText 
                contentKey="hero.tagline" 
                defaultValue="Transforming raw footage into viral content that generates"
                as="span"
              />
              {' '}
              <EditableText 
                contentKey="hero.viewCount" 
                defaultValue="50M+ views"
                as="span"
                className="text-white font-semibold"
              />
              {' '}
              <EditableText 
                contentKey="hero.taglineEnd" 
                defaultValue="and captivates millions."
                as="span"
              />
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-slide-up delay-200">
            <button 
              onClick={scrollToPortfolio}
              className="group px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 hover:gap-4"
            >
              View Portfolio
              <ArrowRight className="w-5 h-5 transition-all duration-300" />
            </button>
            
            <button 
              onClick={() => window.open('https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6', '_blank')}
              className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
            >
              Hire Me
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl animate-fade-in delay-300">
            <div className="text-center">
              <EditableText 
                contentKey="hero.stat1Value" 
                defaultValue="1000+"
                as="div"
                className="text-4xl font-bold text-white mb-2"
              />
              <EditableText 
                contentKey="hero.stat1Label" 
                defaultValue="Viral Reels"
                as="div"
                className="text-sm text-gray-500 uppercase tracking-wider"
              />
            </div>
            <div className="text-center border-x border-white/10">
              <EditableText 
                contentKey="hero.stat2Value" 
                defaultValue="50M+"
                as="div"
                className="text-4xl font-bold text-white mb-2"
              />
              <EditableText 
                contentKey="hero.stat2Label" 
                defaultValue="Total Views"
                as="div"
                className="text-sm text-gray-500 uppercase tracking-wider"
              />
            </div>
            <div className="text-center">
              <EditableText 
                contentKey="hero.stat3Value" 
                defaultValue="150+"
                as="div"
                className="text-4xl font-bold text-white mb-2"
              />
              <EditableText 
                contentKey="hero.stat3Label" 
                defaultValue="Podcasts Edited"
                as="div"
                className="text-sm text-gray-500 uppercase tracking-wider"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>

      {/* Background gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
    </section>
  );
};

export default Hero;
