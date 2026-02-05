import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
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
      <div className="absolute inset-0 bg-gradient-to-br from-[#151515] via-[#1a0b1f] to-[#151515]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d987ff] rounded-full mix-blend-screen filter blur-[128px] animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff84e4] rounded-full mix-blend-screen filter blur-[128px] animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 h-screen flex items-center">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center animate-fade-in">
            <img 
              src="https://customer-assets.emergentagent.com/job_109cc42f-4003-4bc7-84cf-90055b007f77/artifacts/z1qdnejj_LOGO.jpg" 
              alt="AMStudios Logo" 
              className="h-32 md:h-48 object-contain"
            />
          </div>

          {/* Main headline */}
          <h1 className="hero-heading text-white mb-6 animate-slide-up">
            {heroData.title}
          </h1>

          {/* Tagline */}
          <p className="body-large text-[#ffd1e7] mb-4 animate-slide-up delay-100">
            {heroData.tagline}
          </p>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-[#aaa] mb-12 animate-slide-up delay-200">
            {heroData.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
            <button 
              onClick={scrollToPortfolio}
              className="cta-button large group"
            >
              {heroData.ctaText}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={handleUpworkClick}
              className="cta-button large bg-[#d987ff] border-[#d987ff] hover:bg-[#c576ea] hover:border-[#c576ea]"
            >
              {heroData.secondaryCtaText}
              <Play className="ml-2 h-4 w-4" />
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#ffd1e7] rounded-full flex justify-center p-2">
              <div className="w-1 h-3 bg-[#ffd1e7] rounded-full animate-scroll"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
