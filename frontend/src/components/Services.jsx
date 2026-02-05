import React from 'react';
import { services } from '../data/mockData';
import { Video, Music, Youtube, Briefcase, Smartphone, Film, Palette, Zap } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 bg-[#151515]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="section-heading text-white mb-4">
            Services & Specialties
          </h2>
          <p className="body-large text-[#aaa] max-w-2xl mx-auto">
            From commercials to documentaries, I deliver premium editing across every niche with precision and creative excellence
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative animate-fade-in">
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Video className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Commercial Editing</h3>
              <p className="body-small text-[#aaa]">High-impact commercial videos that drive conversions and brand awareness</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.05s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Music className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Music Videos</h3>
              <p className="body-small text-[#aaa]">Cinematic storytelling synchronized perfectly with your music</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Youtube className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">YouTube Content</h3>
              <p className="body-small text-[#aaa]">Retention-focused edits that keep viewers engaged from start to finish</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Briefcase className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Corporate Videos</h3>
              <p className="body-small text-[#aaa]">Professional narratives for brand stories, testimonials, and culture videos</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Smartphone className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Social Media Content</h3>
              <p className="body-small text-[#aaa]">Scroll-stopping short-form content optimized for every platform</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.25s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Film className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Documentary Editing</h3>
              <p className="body-small text-[#aaa]">Compelling long-form narratives with emotional depth and authenticity</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Palette className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Color Grading</h3>
              <p className="body-small text-[#aaa]">Professional color correction and grading for cinematic look</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative animate-fade-in" style={{ animationDelay: '0.35s' }}>
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
              <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                <Zap className="w-7 h-7 text-[#d987ff]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">Motion Graphics</h3>
              <p className="body-small text-[#aaa]">Dynamic animations and graphics that enhance your story</p>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
