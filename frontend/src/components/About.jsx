import React from 'react';
import { aboutData } from '../data/mockData';
import { TrendingUp, Users, Award, Target } from 'lucide-react';

const About = () => {
  const iconMap = {
    0: TrendingUp,
    1: Users,
    2: Award,
    3: Target
  };

  return (
    <section className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#d987ff]/5 rounded-full filter blur-[150px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="section-heading text-white mb-4">
            About AMStudios
          </h2>
          <p className="body-large text-[#aaa] max-w-3xl mx-auto">
            {aboutData.description}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="relative group">
            <div className="p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 text-center h-full">
              <TrendingUp className="w-8 h-8 text-[#d987ff] mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-[#aaa] text-sm uppercase tracking-wider">Projects Completed</div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
          
          <div className="relative group">
            <div className="p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 text-center h-full">
              <Users className="w-8 h-8 text-[#d987ff] mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">200+</div>
              <div className="text-[#aaa] text-sm uppercase tracking-wider">Happy Clients</div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
          
          <div className="relative group">
            <div className="p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 text-center h-full">
              <Award className="w-8 h-8 text-[#d987ff] mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">15+</div>
              <div className="text-[#aaa] text-sm uppercase tracking-wider">Niches Mastered</div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
          
          <div className="relative group">
            <div className="p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 text-center h-full">
              <Target className="w-8 h-8 text-[#d987ff] mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
              <div className="text-[#aaa] text-sm uppercase tracking-wider">Client Satisfaction</div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
        </div>

        {/* Journey timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-semibold text-white text-center mb-12 scroll-animate-scale drop-shadow-lg">
            My Journey
          </h3>
          <div className="space-y-8">
            <div className="relative pl-8 md:pl-12 border-l-2 border-[#d987ff]/30 hover:border-[#d987ff] transition-colors duration-300 scroll-animate-left">
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#d987ff] shadow-lg shadow-[#d987ff]/50"></div>
              <div className="pb-8">
                <div className="flex items-center gap-4 mb-2">
                  <span className="service-button bg-[#d987ff] border-[#d987ff]">2018</span>
                  <h4 className="text-xl font-semibold text-white">The Beginning</h4>
                </div>
                <p className="body-medium text-[#aaa]">Started my journey in video editing, learning the fundamentals and developing my unique style.</p>
              </div>
            </div>
            
            <div className="relative pl-8 md:pl-12 border-l-2 border-[#d987ff]/30 hover:border-[#d987ff] transition-colors duration-300">
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#d987ff] shadow-lg shadow-[#d987ff]/50"></div>
              <div className="pb-8">
                <div className="flex items-center gap-4 mb-2">
                  <span className="service-button bg-[#d987ff] border-[#d987ff]">2020</span>
                  <h4 className="text-xl font-semibold text-white">Going Professional</h4>
                </div>
                <p className="body-medium text-[#aaa]">Transitioned to full-time freelancing on Upwork, working with clients globally across diverse industries.</p>
              </div>
            </div>
            
            <div className="relative pl-8 md:pl-12 border-l-2 border-[#d987ff]/30 hover:border-[#d987ff] transition-colors duration-300">
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#d987ff] shadow-lg shadow-[#d987ff]/50"></div>
              <div className="pb-8">
                <div className="flex items-center gap-4 mb-2">
                  <span className="service-button bg-[#d987ff] border-[#d987ff]">2022</span>
                  <h4 className="text-xl font-semibold text-white">Expanding Horizons</h4>
                </div>
                <p className="body-medium text-[#aaa]">Mastered advanced techniques in color grading, motion graphics, and cinematic storytelling.</p>
              </div>
            </div>
            
            <div className="relative pl-8 md:pl-12 border-l-2 border-[#d987ff]/30 hover:border-[#d987ff] transition-colors duration-300">
              <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[#d987ff] shadow-lg shadow-[#d987ff]/50"></div>
              <div className="pb-8">
                <div className="flex items-center gap-4 mb-2">
                  <span className="service-button bg-[#d987ff] border-[#d987ff]">2024</span>
                  <h4 className="text-xl font-semibold text-white">AMStudios Born</h4>
                </div>
                <p className="body-medium text-[#aaa]">Established AMStudios as a premium editing brand, delivering exceptional results for top-tier clients.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
