import React, { useState } from 'react';
import { Instagram, Youtube, Mic, Video, Sparkles, Check } from 'lucide-react';

const Services = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Every Format, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Every Platform</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            From viral reels to professional podcasts—expertise across all platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Instagram Reels - Large */}
          <div
            onMouseEnter={() => setHoveredId(1)}
            onMouseLeave={() => setHoveredId(null)}
            className="md:col-span-2 md:row-span-2 group relative"
          >
            <div className={`h-full p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer ${hoveredId === 1 ? 'scale-[1.02]' : ''}`}>
              <div className="absolute top-4 right-4">
                <div className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span className="text-xs font-bold text-white">POPULAR</span>
                </div>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center mb-6">
                <Instagram className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Instagram Reels</h3>
              <p className="text-sm font-semibold text-purple-400 mb-4">Stop the scroll, start the views</p>
              <p className="text-base text-gray-400 mb-6">Viral-ready reels with trending sounds and hook-driven editing.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Basic & advanced reels</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Hook strategy & pacing</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Caption animations</span>
                </div>
              </div>
            </div>
          </div>

          {/* YouTube */}
          <div onMouseEnter={() => setHoveredId(2)} onMouseLeave={() => setHoveredId(null)} className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-red-500/50 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-4">
                <Youtube className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">YouTube Videos</h3>
              <p className="text-sm text-purple-400 mb-3">Keep them watching</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">Vlogs</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">Gaming</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">Tech</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">Education</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-gray-300">Reviews</span>
              </div>
            </div>
          </div>

          {/* Podcast - Large */}
          <div onMouseEnter={() => setHoveredId(3)} onMouseLeave={() => setHoveredId(null)} className="md:col-span-2 md:row-span-2 group relative">
            <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-blue-500/50 transition-all duration-500 cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-6">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Podcast Editing</h3>
              <p className="text-sm font-semibold text-purple-400 mb-4">Professional sound, premium look</p>
              <p className="text-base text-gray-400 mb-6">Full production with multi-cam and audio mastering.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Multi-cam sync</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Audio enhancement</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Cinematic trailer</span>
                </div>
              </div>
            </div>
          </div>

          {/* TikTok */}
          <div onMouseEnter={() => setHoveredId(4)} onMouseLeave={() => setHoveredId(null)} className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                <Video className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">TikTok Content</h3>
              <p className="text-sm text-purple-400 mb-3">Algorithm-friendly</p>
              <p className="text-sm text-gray-400">Fast-paced viral edits.</p>
            </div>
          </div>

          {/* More services... */}
          <div className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-green-500/50 transition-all duration-500 cursor-pointer">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="text-xl font-bold text-white mb-2">YouTube Shorts</h3>
              <p className="text-sm text-gray-400 mb-3">Vertical format optimization</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Check className="w-3 h-3 text-green-400" />
                  <span>Attention-grabbing hooks</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Check className="w-3 h-3 text-green-400" />
                  <span>Trending format styles</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Check className="w-3 h-3 text-green-400" />
                  <span>Algorithm-friendly edits</span>
                </div>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-violet-500/50 transition-all duration-500 cursor-pointer">
              <div className="text-4xl mb-3">🎬</div>
              <h3 className="text-xl font-bold text-white mb-2">Video Podcasts</h3>
              <p className="text-sm text-gray-400">Visual podcast production</p>
            </div>
          </div>

          <div className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-yellow-500/50 transition-all duration-500 cursor-pointer">
              <div className="text-4xl mb-3">🎵</div>
              <h3 className="text-xl font-bold text-white mb-2">Audiograms</h3>
              <p className="text-sm text-gray-400">Animated waveforms</p>
            </div>
          </div>

          <div className="group relative">
            <div className="h-full p-6 rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-indigo-500/50 transition-all duration-500 cursor-pointer">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-xl font-bold text-white mb-2">Captions</h3>
              <p className="text-sm text-gray-400">Animated subtitles</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-4xl mx-auto">
          <div className="relative p-10 rounded-3xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">Not sure what you need?</h3>
              <p className="text-lg text-gray-300 mb-8">Let's chat about your content goals.</p>
              <a 
                href="https://www.upwork.com/freelancers/~013ce3bb4f3ee67df6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300"
              >
                Message Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
