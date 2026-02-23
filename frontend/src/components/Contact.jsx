import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ExternalLink, Mail, ChevronDown, Copy, Check } from 'lucide-react';
import { contactData } from '../data/mockData';

const Contact = () => {
  const [showHireMenu, setShowHireMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowHireMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    <section className="py-24 bg-[#0f0715] relative overflow-hidden scroll-animate">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 parallax" data-speed="0.2">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#d987ff] rounded-full mix-blend-screen filter blur-[150px] animate-glow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ff84e4] rounded-full mix-blend-screen filter blur-[150px] animate-glow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA card */}
          <div className="relative group scroll-animate-scale">
            <div className="p-12 md:p-16 rounded-2xl bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border-2 border-[#d987ff]/30 text-center">
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d987ff]/20 border border-[#d987ff]/50 mb-8">
                <div className="w-2 h-2 rounded-full bg-[#d987ff] animate-pulse"></div>
                <span className="text-[#ffd1e7] text-sm font-medium uppercase tracking-wider">
                  {contactData.availability}
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {contactData.ctaTitle}
              </h2>

              {/* Description */}
              <p className="body-large text-[#aaa] mb-10 max-w-2xl mx-auto">
                {contactData.ctaDescription}
              </p>

              {/* CTA Button with Dropdown */}
              <div className="flex justify-center">
                <div className="relative" ref={menuRef}>
                  <button 
                    onClick={() => setShowHireMenu(!showHireMenu)}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#d987ff] text-white font-semibold rounded-full hover:bg-[#c576ea] transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30"
                  >
                    Hire Me
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showHireMenu ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showHireMenu && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-80 bg-[#1a0b1f] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 overflow-hidden z-50 animate-fade-in">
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

              {/* Upwork link */}
              <div className="mt-8 pt-8 border-t border-[#d987ff]/20">
                <p className="text-[#aaa] text-sm mb-2">View my full profile:</p>
                <a 
                  href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d987ff] hover:text-[#ffd1e7] transition-colors inline-flex items-center gap-2 font-mono text-sm"
                >
                  upwork.com/freelancers/~013ce3bb4f3ee67df6
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
