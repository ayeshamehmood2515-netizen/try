import React from 'react';
import { services } from '../data/mockData';
import { Instagram, Youtube, Mic, Video, Smartphone, Film, Music, Type } from 'lucide-react';

const Services = () => {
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

  return (
    <section className="py-24 relative overflow-hidden scroll-animate">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#d987ff] rounded-full filter blur-[140px] animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-[#ff84e4] rounded-full filter blur-[140px] animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 scroll-animate-blur">
          <h2 className="section-heading text-white mb-4 drop-shadow-lg">
            Services I Offer
          </h2>
          <p className="body-large text-[#ddd] max-w-2xl mx-auto drop-shadow-md">
            Specialized editing services tailored for modern content creators who want results, not just edits
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.length > 0 && services[0] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[0].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[0].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[0].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 1 && services[1] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[1].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[1].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[1].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 2 && services[2] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[2].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[2].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[2].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 3 && services[3] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[3].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[3].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[3].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 4 && services[4] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[4].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[4].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[4].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 5 && services[5] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[5].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[5].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[5].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 6 && services[6] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[6].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[6].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[6].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}

          {services.length > 7 && services[7] && (
            <div className="group relative stagger-item">
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a0b1f]/80 to-[#0f0715]/80 border border-[#d987ff]/20 hover:border-[#d987ff]/50 backdrop-blur-sm transition-all duration-300 h-full hover:transform hover:scale-105">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center mb-4 group-hover:animate-pulse">
                  {React.createElement(iconMap[services[7].icon], { className: "w-7 h-7 text-white" })}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#ffd1e7] transition-colors">
                  {services[7].name}
                </h3>
                <p className="body-small text-[#aaa]">{services[7].description}</p>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#d987ff]/20 to-[#ff84e4]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
