import React, { useState } from 'react';
import { TrendingUp, Users, Award, Target, Sparkles, Zap, Heart } from 'lucide-react';
import EditableText from './EditableText';

const About = () => {
  const [activeYear, setActiveYear] = useState(2025);

  const journeySteps = [
    {
      year: 2019,
      title: "The Spark",
      description: "Started experimenting with short-form content, falling in love with the rhythm of 15-second storytelling.",
      icon: Sparkles,
      color: "from-yellow-400 to-orange-400"
    },
    {
      year: 2023,
      title: "First Viral Hit",
      description: "A fashion reel hit 5M views overnight. Brands started calling. The game changed.",
      icon: Zap,
      color: "from-purple-400 to-pink-400"
    },
    {
      year: 2024,
      title: "Podcast Revolution",
      description: "Expanded into long-form. Helped launch 50+ successful podcast shows with premium editing.",
      icon: Heart,
      color: "from-blue-400 to-cyan-400"
    },
    {
      year: 2025,
      title: "Content Strategist",
      description: "Now partnering with top creators and brands to create content that doesn't just go viral—it converts.",
      icon: Target,
      color: "from-green-400 to-emerald-400"
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">About Me</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              <EditableText 
                contentKey="about.headingStart" 
                defaultValue="Turning Ideas Into"
                as="span"
              />
              {' '}
              <EditableText 
                contentKey="about.headingHighlight" 
                defaultValue="Viral Moments"
                as="span"
                className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
              />
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              <EditableText 
                contentKey="about.description" 
                defaultValue="I'm Ayesha Mehmood—a content creator and video editor who specializes in making content that stops the scroll and keeps people watching."
                as="span"
                multiline
              />
            </p>
          </div>

          {/* Stats Grid - Interactive Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            <div className="group relative">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">1000+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Viral Reels</div>
              </div>
            </div>

            <div className="group relative">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-pink-500/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20">
                <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6 text-pink-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">50M+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Total Views</div>
              </div>
            </div>

            <div className="group relative">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">150+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Podcasts</div>
              </div>
            </div>

            <div className="group relative">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-green-500/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">95%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Retention</div>
              </div>
            </div>
          </div>

          {/* Journey Timeline - Interactive */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-white text-center mb-12">The Journey</h3>
            
            {/* Year selector */}
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
              {journeySteps.map((step) => (
                <button
                  key={step.year}
                  onClick={() => setActiveYear(step.year)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeYear === step.year
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-110'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {step.year}
                </button>
              ))}
            </div>

            {/* Active year content */}
            {journeySteps.map((step) => (
              activeYear === step.year && (
                <div key={step.year} className="animate-fade-in">
                  <div className="max-w-4xl mx-auto">
                    <div className="relative p-10 rounded-3xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-white/10 backdrop-blur-sm overflow-hidden">
                      {/* Animated gradient background */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-5`} />
                      
                      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        {/* Icon */}
                        <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-2xl`}>
                          {React.createElement(step.icon, { className: "w-12 h-12 text-white" })}
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left">
                          <div className="text-5xl font-bold text-white mb-3">{step.year}</div>
                          <h4 className="text-2xl font-bold text-white mb-4">{step.title}</h4>
                          <p className="text-lg text-gray-300 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>

          {/* Skills/Specialties */}
          <div>
            <h3 className="text-3xl font-bold text-white text-center mb-12">What Makes My Edits Different</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-6xl mb-4">🎯</div>
                <h4 className="text-xl font-bold text-white mb-3">Hook-Driven</h4>
                <p className="text-gray-400">Every video grabs attention in the first 3 seconds. No second chances online.</p>
              </div>

              <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-6xl mb-4">⚡</div>
                <h4 className="text-xl font-bold text-white mb-3">Retention Focused</h4>
                <p className="text-gray-400">Strategic pacing that keeps viewers watching until the very last frame.</p>
              </div>

              <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-6xl mb-4">🎨</div>
                <h4 className="text-xl font-bold text-white mb-3">Brand-Aligned</h4>
                <p className="text-gray-400">Every edit reflects your unique voice and connects with your audience.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
