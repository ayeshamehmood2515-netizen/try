import React from 'react';
import { services } from '../data/mockData';
import { Video, Music, Youtube, Briefcase, Smartphone, Film, Palette, Zap } from 'lucide-react';

const Services = () => {
  const iconMap = {
    'video': Video,
    'music': Music,
    'youtube': Youtube,
    'briefcase': Briefcase,
    'smartphone': Smartphone,
    'film': Film,
    'palette': Palette,
    'zap': Zap
  };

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
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div 
                key={index}
                className="group relative animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="p-6 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-full bg-[#d987ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#d987ff]/20 transition-colors">
                    <Icon className="w-7 h-7 text-[#d987ff]" />
                  </div>

                  {/* Service name */}
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="body-small text-[#aaa]">
                    {service.description}
                  </p>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
