import React from 'react';
import { testimonials } from '../data/mockData';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 relative scroll-animate">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16 scroll-animate-blur">
          <h2 className="section-heading text-white mb-4 drop-shadow-lg">
            What Clients Say
          </h2>
          <p className="body-large text-[#ddd] max-w-2xl mx-auto drop-shadow-md">
            Real results from real creators and brands who trusted me with their content
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[0].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[0].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[0].avatar} alt={testimonials[0].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[0].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[0].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[1].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[1].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[1].avatar} alt={testimonials[1].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[1].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[1].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[2].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[2].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[2].avatar} alt={testimonials[2].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[2].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[2].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[3].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[3].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[3].avatar} alt={testimonials[3].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[3].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[3].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[4].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[4].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[4].avatar} alt={testimonials[4].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[4].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[4].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          <div className="group relative stagger-item">
            <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
              <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />
              <div className="flex gap-1 mb-4">
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              </div>
              <p className="body-medium text-[#aaa] mb-6 leading-relaxed">"{testimonials[5].text}"</p>
              <div className="mb-6">
                <span className="service-button bg-[#151515] border-[#717171] text-xs">{testimonials[5].project}</span>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                <img src={testimonials[5].avatar} alt={testimonials[5].name} className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30" />
                <div>
                  <h4 className="text-white font-medium">{testimonials[5].name}</h4>
                  <p className="text-[#aaa] text-sm">{testimonials[5].role}</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
