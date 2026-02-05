import React, { useState } from 'react';
import { services } from '../data/mockData';
import { Instagram, Youtube, Mic, Video, Smartphone, Film, Music, Type, Sparkles, Check, ArrowRight } from 'lucide-react';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const iconMap = {
    'instagram': Instagram,
    'youtube': Youtube,
    'mic': Mic,
    'video': Video,
    'smartphone': Smartphone,
    'film': Film,
    'music': Music,
    'type': Type
  };

  const colorMap = {
    0: 'from-pink-500 to-purple-500',
    1: 'from-red-500 to-orange-500',
    2: 'from-purple-500 to-blue-500',
    3: 'from-cyan-500 to-blue-500',
    4: 'from-green-500 to-emerald-500',
    5: 'from-violet-500 to-purple-500',
    6: 'from-yellow-500 to-orange-500',
    7: 'from-indigo-500 to-blue-500'
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Every Format, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Every Platform</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            From viral reels to professional podcasts—I've got the expertise to make your content stand out on any platform.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Service 1 - Instagram Reels (Large) */}
          <div
            onMouseEnter={() => setHoveredService(0)}
            onMouseLeave={() => setHoveredService(null)}
            className="md:col-span-2 md:row-span-2 group relative"
          >
            <div className={`h-full p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer hover:scale-[1.02] ${
              hoveredService === 0 ? 'shadow-2xl shadow-purple-500/20' : ''
            }`}>
              <div className="absolute top-4 right-4">
                <div className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span className="text-xs font-bold text-white uppercase">Most Popular</span>
                </div>
              </div>

              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorMap[0]} flex items-center justify-center mb-6 transform transition-all duration-500 ${
                hoveredService === 0 ? 'scale-110 rotate-6' : ''
              }`}>
                <Instagram className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
                {services[0].name}
              </h3>
              
              <p className="text-sm font-semibold text-purple-400 mb-4">{services[0].tagline}</p>
              
              <p className="text-base text-gray-400 mb-6 leading-relaxed">{services[0].description}</p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{services[0].features[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{services[0].features[1]}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{services[0].features[2]}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{services[0].features[3]}</span>
                </div>
              </div>

              <div className={`flex items-center gap-2 text-purple-400 font-semibold text-sm transition-all duration-300 ${
                hoveredService === 0 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
              }`}>
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${colorMap[0]} opacity-0 blur-xl transition-opacity duration-500 -z-10 ${
              hoveredService === 0 ? 'opacity-20' : ''
            }`} />
          </div>

          {/* Services 2-8 (Regular size) */}
          {[1, 2, 3, 4, 5, 6, 7].map((idx) => {
            const service = services[idx];
            const Icon = iconMap[service.icon];
            const isLarge = idx === 2;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredService(idx)}
                onMouseLeave={() => setHoveredService(null)}
                className={`group relative ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <div className={`h-full p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer hover:scale-[1.02] ${
                  hoveredService === idx ? 'shadow-2xl shadow-purple-500/20' : ''
                }`}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorMap[idx]} flex items-center justify-center mb-6 transform transition-all duration-500 ${
                    hoveredService === idx ? 'scale-110 rotate-6' : ''
                  }`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
                    {service.name}
                  </h3>
                  
                  <p className="text-sm font-semibold text-purple-400 mb-4">{service.tagline}</p>
                  
                  <p className={`text-gray-400 mb-6 leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {service.description}
                  </p>

                  {isLarge && (
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{service.features[0]}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{service.features[1]}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{service.features[2]}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{service.features[3]}</span>
                      </div>
                    </div>
                  )}

                  <div className={`flex items-center gap-2 text-purple-400 font-semibold text-sm transition-all duration-300 ${
                    hoveredService === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}>
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${colorMap[idx]} opacity-0 blur-xl transition-opacity duration-500 -z-10 ${
                  hoveredService === idx ? 'opacity-20' : ''
                }`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-4xl mx-auto">
          <div className="relative p-10 rounded-3xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 animate-gradient" />
            
            <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Not sure what you need?
              </h3>
              <p className="text-lg text-gray-300 mb-8">
                Let's chat about your content goals and I'll recommend the perfect editing package for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                  Schedule a Call
                </button>
                <button className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-2xl hover:bg-white/5 transition-all duration-300">
                  See Pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
