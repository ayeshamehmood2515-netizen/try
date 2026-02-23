import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';

const IntroVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In real implementation, this would control the actual video player
  };

  return (
    <section className="py-24 relative scroll-animate">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12 scroll-animate-blur">
            <h2 className="section-heading text-white mb-4 drop-shadow-lg">
              Watch My Intro
            </h2>
            <p className="body-large text-[#ddd] max-w-2xl mx-auto drop-shadow-md">
              See how I transform raw footage into viral content that gets millions of views
            </p>
          </div>

          {/* Video container */}
          <div className="relative group scroll-animate-scale">
            {/* Glass card wrapper */}
            <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#1a0b1f] to-[#0f0715] p-1">
              <div className="relative aspect-video bg-[#151515] rounded-lg overflow-hidden">
                {/* Placeholder thumbnail */}
                <img 
                  src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&h=675&fit=crop" 
                  alt="Introduction Video Thumbnail"
                  className="w-full h-full object-cover"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>

                {/* Video Coming Soon text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-wider">
                      VIDEO COMING SOON
                    </p>
                    <p className="text-lg text-gray-300">Stay tuned for the intro video</p>
                  </div>
                </div>

                {/* Video title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-medium">
                    Why Choose AMStudios?
                  </h3>
                  <p className="text-[#aaa] text-sm mt-1">
                    3:45 • Introduction & Process Overview
                  </p>
                </div>
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#d987ff] to-[#ff84e4] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>

          {/* Note */}
          <p className="text-center text-[#717171] text-sm mt-6">
            Replace this placeholder with your actual introduction video URL
          </p>
        </div>
      </div>
    </section>
  );
};

export default IntroVideo;
