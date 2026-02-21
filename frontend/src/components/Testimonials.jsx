import React, { useState } from 'react';
import { testimonials } from '../data/mockData';
import { Star, Quote, X, ChevronRight } from 'lucide-react';

const TestimonialCard = ({ testimonial, onReadMore }) => {
  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return { text, isTruncated: false };
    return { text: text.substring(0, maxLength) + '...', isTruncated: true };
  };

  const { text, isTruncated } = truncateText(testimonial.text);

  return (
    <div className="group relative stagger-item h-full">
      <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/20 hover:border-[#d987ff]/50 transition-all duration-300 flex flex-col">
        <Quote className="w-8 h-8 text-[#d987ff]/30 mb-3 flex-shrink-0" />
        <div className="flex gap-1 mb-3 flex-shrink-0">
          <Star className="w-4 h-4 fill-[#d987ff] text-[#d987ff]" />
          <Star className="w-4 h-4 fill-[#d987ff] text-[#d987ff]" />
          <Star className="w-4 h-4 fill-[#d987ff] text-[#d987ff]" />
          <Star className="w-4 h-4 fill-[#d987ff] text-[#d987ff]" />
          <Star className="w-4 h-4 fill-[#d987ff] text-[#d987ff]" />
        </div>
        <p className="text-sm text-[#aaa] mb-4 leading-relaxed flex-grow">"{text}"</p>
        {isTruncated && (
          <button 
            onClick={() => onReadMore(testimonial)}
            className="text-[#d987ff] text-sm font-medium hover:text-[#ffd1e7] transition-colors inline-flex items-center gap-1 mb-4"
          >
            See More <ChevronRight className="w-4 h-4" />
          </button>
        )}
        <div className="mb-3 flex-shrink-0">
          <span className="inline-block px-3 py-1 bg-[#151515] border border-[#717171] rounded-full text-xs text-gray-300">{testimonial.project}</span>
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-[#d987ff]/10 flex-shrink-0">
          <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full border-2 border-[#d987ff]/30" />
          <div>
            <h4 className="text-white font-medium text-sm">{testimonial.name}</h4>
            <p className="text-[#aaa] text-xs">{testimonial.role}</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 rounded-2xl bg-[#d987ff]/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
    </div>
  );
};

const Testimonials = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const handleReadMore = (testimonial) => {
    setSelectedTestimonial(testimonial);
  };

  const closeModal = () => {
    setSelectedTestimonial(null);
  };

  return (
    <section className="py-24 relative scroll-animate">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12 scroll-animate-blur">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            What Clients Say
          </h2>
          <p className="text-lg text-[#ddd] max-w-2xl mx-auto drop-shadow-md mb-6">
            Real results from real creators and brands who trusted me with their content
          </p>
          {/* Client count */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
            <span className="text-3xl font-bold text-white">350+</span>
            <span className="text-[#d987ff] font-medium">Satisfied Clients</span>
          </div>
        </div>

        {/* Testimonials grid - 6 cards, 3 per row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <TestimonialCard 
              key={testimonial.id || index} 
              testimonial={testimonial} 
              onReadMore={handleReadMore}
            />
          ))}
        </div>
      </div>

      {/* Modal for full testimonial */}
      {selectedTestimonial && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4" onClick={closeModal}>
          <div 
            className="bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] border border-[#d987ff]/30 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <Quote className="w-12 h-12 text-[#d987ff]/30 mb-4" />
            <div className="flex gap-1 mb-4">
              <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
              <Star className="w-5 h-5 fill-[#d987ff] text-[#d987ff]" />
            </div>
            
            <p className="text-[#ddd] text-lg leading-relaxed mb-6">"{selectedTestimonial.text}"</p>
            
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-[#151515] border border-[#717171] rounded-full text-sm text-gray-300">{selectedTestimonial.project}</span>
            </div>
            
            <div className="flex items-center gap-4 pt-6 border-t border-[#d987ff]/20">
              <img src={selectedTestimonial.avatar} alt={selectedTestimonial.name} className="w-14 h-14 rounded-full border-2 border-[#d987ff]/30" />
              <div>
                <h4 className="text-white font-semibold text-lg">{selectedTestimonial.name}</h4>
                <p className="text-[#aaa]">{selectedTestimonial.role}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
