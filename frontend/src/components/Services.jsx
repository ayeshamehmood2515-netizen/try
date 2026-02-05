import React, { useState } from 'react';
import { Instagram, Youtube, Mic, Video, Smartphone, Film, Music, Type, Sparkles, Check, ArrowRight } from 'lucide-react';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      id: 1,
      name: "Instagram Reels",
      tagline: "Stop the scroll, start the views",
      description: "Viral-ready reels with trending sounds, seamless transitions, and hook-driven editing that captures attention in 0.5 seconds.",
      icon: Instagram,
      color: "from-pink-500 to-purple-500",
      features: ["Trending audio", "Hook strategy", "Caption animations", "Export optimization"],
      popular: true
    },
    {
      id: 2,
      name: "YouTube Videos",
      tagline: "Content that keeps them watching",
      description: "Long-form edits with retention-focused pacing, engaging storytelling, and algorithm-friendly optimization.",
      icon: Youtube,
      color: "from-red-500 to-orange-500",
      features: ["Retention editing", "Thumbnail design", "B-roll integration", "SEO optimization"]
    },
    {
      id: 3,
      name: "Podcast Editing",
      tagline: "Professional sound, premium look",
      description: "Full episode production with multi-cam switching, audio enhancement, animated captions, and shareable audiograms.",
      icon: Mic,
      color: "from-purple-500 to-blue-500",
      features: ["Multi-cam sync", "Audio mastering", "Dynamic captions", "Social clips"]
    },
    {
      id: 4,
      name: "TikTok Content",
      tagline: "Algorithm-friendly edits",
      description: "Fast-paced, trend-aware content that stops the scroll and drives engagement with strategic hooks.",
      icon: Video,
      color: "from-cyan-500 to-blue-500",
      features: ["Trend integration", "Fast pacing", "Hook optimization", "Viral templates"]
    },
    {
      id: 5,
      name: "YouTube Shorts",
      tagline: "Vertical videos, massive reach",
      description: "Snackable vertical videos optimized for maximum views, watch time, and subscriber growth.",
      icon: Smartphone,
      color: "from-green-500 to-emerald-500",
      features: ["Vertical format", "Quick hooks", "Text overlays", "Thumbnail frames"]
    },
    {
      id: 6,
      name: "Video Podcasts",
      tagline: "Engage with video, not just audio",
      description: "Dynamic video podcasts with b-roll, lower thirds, and professional polish that keeps viewers engaged.",
      icon: Film,
      color: "from-violet-500 to-purple-500",
      features: ["B-roll insertion", "Lower thirds", "Visual effects", "Color grading"]
    },
    {
      id: 7,
      name: "Audiograms",
      tagline: "Promote your podcast visually",
      description: "Eye-catching animated waveforms perfect for social media promotion across all platforms.",
      icon: Music,
      color: "from-yellow-500 to-orange-500",
      features: ["Custom branding", "Waveform animation", "Social sizing", "Text highlights"]
    },
    {
      id: 8,
      name: "Captions & Subtitles",
      tagline: "Accessibility meets engagement",
      description: "Animated captions that boost retention by 80% and make your content accessible to everyone worldwide.",
      icon: Type,
      color: "from-indigo-500 to-blue-500",
      features: ["Auto-sync", "Style customization", "Multi-language", "Keyword emphasis"]
    }
  ];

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
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className={`group relative ${
                index === 0 || index === 2 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`h-full p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer hover:scale-[1.02] ${
                hoveredService === service.id ? 'shadow-2xl shadow-purple-500/20' : ''
              }`}>
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-white" />
                      <span className="text-xs font-bold text-white uppercase">Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 transform transition-all duration-500 ${
                  hoveredService === service.id ? 'scale-110 rotate-6' : ''
                }`}>
                  {React.createElement(service.icon, { className: "w-8 h-8 text-white" })}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
                  {service.name}
                </h3>
                
                <p className="text-sm font-semibold text-purple-400 mb-4">{service.tagline}</p>
                
                <p className={`text-gray-400 mb-6 leading-relaxed ${
                  index === 0 || index === 2 ? 'text-base' : 'text-sm'
                }`}>
                  {service.description}
                </p>

                {/* Features */}
                {(index === 0 || index === 2) && (
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA - appears on hover */}
                <div className={`flex items-center gap-2 text-purple-400 font-semibold text-sm transition-all duration-300 ${
                  hoveredService === service.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                }`}>
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.color} opacity-0 blur-xl transition-opacity duration-500 -z-10 ${
                hoveredService === service.id ? 'opacity-20' : ''
              }`} />
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-4xl mx-auto">
          <div className="relative p-10 rounded-3xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 overflow-hidden">
            {/* Animated background */}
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
