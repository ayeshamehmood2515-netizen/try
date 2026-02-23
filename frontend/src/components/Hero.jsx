import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, Sparkles, ChevronDown, ExternalLink, Mail, Copy, Check } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showHireMenu, setShowHireMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowHireMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText('mustafa.mehmood2515@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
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
              <span className="text-sm text-gray-300 font-medium">Premium Content Creator</span>
            </div>
          </div>

          {/* Main heading */}
          <div className="space-y-6 mb-12">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tight animate-slide-up">
              <span className="block text-white">MUSTAFA</span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">MEHMOOD</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl animate-slide-up delay-100 leading-relaxed">
              Transforming raw footage into viral content that generates <span className="text-white font-semibold">50M+ views</span> and captivates millions.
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
            
            {/* Hire Me with dropdown */}
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setShowHireMenu(!showHireMenu)}
                className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/5 transition-all duration-300 backdrop-blur-sm inline-flex items-center gap-2"
              >
                Hire Me
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showHireMenu ? 'rotate-180' : ''}`} />
              </button>
              
              {showHireMenu && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-[#1a0b1f] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 overflow-hidden z-50 animate-fade-in">
                  <a 
                    href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-4 text-white hover:bg-purple-500/20 transition-colors border-b border-purple-500/20"
                  >
                    <ExternalLink className="w-5 h-5 text-purple-400" />
                    <div>
                      <div className="font-semibold">Hire via Upwork</div>
                      <div className="text-xs text-gray-400">Top Rated Plus Freelancer</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 px-5 py-4 text-white hover:bg-purple-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-purple-400 flex-shrink-0" />
                    <div className="flex-grow min-w-0">
                      <div className="font-semibold">Contact via Email</div>
                      <div className="text-xs text-gray-400 truncate">mustafa.mehmood2515@gmail.com</div>
                    </div>
                    <button 
                      onClick={copyEmail}
                      className="flex-shrink-0 p-2 hover:bg-purple-500/30 rounded-lg transition-colors"
                      title="Copy email"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className={`mt-20 grid grid-cols-3 gap-8 max-w-3xl animate-fade-in delay-300 transition-all duration-300 ${showHireMenu ? 'transform translate-y-32 opacity-50' : ''}`}>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">1000+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Viral Reels</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-4xl font-bold text-white mb-2">50M+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Podcasts Edited</div>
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
