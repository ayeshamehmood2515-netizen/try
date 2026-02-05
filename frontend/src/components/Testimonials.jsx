import React from 'react';
import { testimonials } from '../data/mockData';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#0f0715]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="section-heading text-white mb-4">
            Client Testimonials
          </h2>
          <p className="body-large text-[#aaa] max-w-2xl mx-auto">
            Don't just take my word for it—hear what clients have to say about their experience working with AMStudios
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className="group relative animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-[#d987ff]/30 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="body-medium text-[#aaa] mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Project tag */}
                <div className="mb-6">
                  <span className="service-button bg-[#151515] border-[#717171] text-xs">
                    {testimonial.project}
                  </span>
                </div>

                {/* Author info */}
                <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/10">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-[#d987ff]/30"
                  />
                  <div>
                    <h4 className="text-white font-medium">
                      {testimonial.name}
                    </h4>
                    <p className="text-[#aaa] text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-lg bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
