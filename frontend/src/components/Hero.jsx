import React from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { heroData } from '../data/mockData';

const Hero = () => {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUpworkClick = () => {
    window.open('https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6', '_blank');
  };

  return (
    <section className="hero-section relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a0b1f] to-[#0a0a0a]">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#d987ff] rounded-full mix-blend-screen filter blur-[140px] animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#ff84e4] rounded-full mix-blend-screen filter blur-[140px] animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#c576ea] rounded-full mix-blend-screen filter blur-[120px] animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
        
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 h-screen flex items-center">
        <div className="max-w-6xl mx-auto text-center w-full">
          {/* Premium badge */}
          <div className="mb-8 flex justify-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 border border-[#d987ff]/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#d987ff] animate-pulse" />
              <span className="text-[#ffd1e7] text-sm font-medium uppercase tracking-wider">Premium Content Creator</span>
            </div>
          </div>

          {/* Main headline */}
          <h1 className="hero-heading text-white mb-6 animate-slide-up animate-blur-in">
            {heroData.title}
          </h1>

          {/* Tagline with gradient */}
          <p className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-[#d987ff] via-[#ff84e4] to-[#ffd1e7] bg-clip-text text-transparent mb-4 animate-slide-up delay-100">
            {heroData.tagline}
          </p>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[#aaa] max-w-3xl mx-auto mb-12 animate-slide-up delay-200">
            {heroData.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
            <button 
              onClick={scrollToPortfolio}
              className="cta-button large group bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 hover:shadow-2xl hover:shadow-[#d987ff]/50"
            >
              {heroData.ctaText}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={handleUpworkClick}
              className="cta-button large bg-transparent border-2 border-[#d987ff] text-[#d987ff] hover:bg-[#d987ff] hover:text-white"
            >
              {heroData.secondaryCtaText}
              <Play className="ml-2 h-4 w-4" />
            </button>
          </div>

          {/* Social proof badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm animate-fade-in delay-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#d987ff] animate-pulse"></div>
              <span className="text-[#aaa]">50M+ Views Generated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#ff84e4] animate-pulse"></div>
              <span className="text-[#aaa]">1000+ Viral Reels</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#ffd1e7] animate-pulse"></div>
              <span className="text-[#aaa]">150+ Podcasts Edited</span>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#d987ff] rounded-full flex justify-center p-2">
              <div className="w-1 h-3 bg-[#d987ff] rounded-full animate-scroll"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
