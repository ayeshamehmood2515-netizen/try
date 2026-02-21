import React, { useState } from 'react';
import { portfolioProjects } from '../data/mockData';
import { Play, Eye, TrendingUp, ArrowUpRight, Instagram, Youtube } from 'lucide-react';

const Portfolio = () => {
  const [activeView, setActiveView] = useState('reels'); // 'reels' or 'youtube'

  return (
    <section id="portfolio" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 max-w-4xl">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Content That <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Goes Viral</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            From vertical reels dominating Instagram to YouTube videos with millions of views—see both formats in action.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-4 mb-12">
          <button
            onClick={() => setActiveView('reels')}
            className={`group flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
              activeView === 'reels'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            <Instagram className="w-5 h-5" />
            <span>Instagram Reels</span>
            <div className={`px-2 py-1 rounded-full text-xs font-bold ${
              activeView === 'reels' ? 'bg-white/20' : 'bg-white/10'
            }`}>
              10
            </div>
          </button>

          <button
            onClick={() => setActiveView('youtube')}
            className={`group flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
              activeView === 'youtube'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            <Youtube className="w-5 h-5" />
            <span>YouTube Videos</span>
            <div className={`px-2 py-1 rounded-full text-xs font-bold ${
              activeView === 'youtube' ? 'bg-white/20' : 'bg-white/10'
            }`}>
              6
            </div>
          </button>
        </div>

        {/* Reels View - Vertical Grid */}
        {activeView === 'reels' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
            {/* Reel 1 - Large */}
            <div className="col-span-1 md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16] md:aspect-auto">
              <img 
                src={portfolioProjects[0].thumbnail} 
                alt={portfolioProjects[0].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                <span className="px-3 py-1.5 bg-purple-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                  <Instagram className="w-3.5 h-3.5" />
                  REEL
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                  <TrendingUp className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[0].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2">{portfolioProjects[0].title}</h3>
                <p className="text-sm text-gray-300 mb-3">{portfolioProjects[0].description}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs text-white/80 px-2 py-1 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[0].tags[0]}</span>
                  <span className="text-xs text-white/80 px-2 py-1 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[0].tags[1]}</span>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                <div className="w-20 h-20 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                  <Play className="w-9 h-9 text-black fill-black ml-1" />
                </div>
              </div>
            </div>

            {/* Reels 2-8 */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[1].thumbnail} 
                alt={portfolioProjects[1].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[1].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[1].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[2].thumbnail} 
                alt={portfolioProjects[2].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[2].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[2].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[3].thumbnail} 
                alt={portfolioProjects[3].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[3].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[3].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[4].thumbnail} 
                alt={portfolioProjects[4].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[4].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[4].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[5].thumbnail} 
                alt={portfolioProjects[5].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[5].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[5].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[6].thumbnail} 
                alt={portfolioProjects[6].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[6].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[6].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[7].thumbnail} 
                alt={portfolioProjects[7].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[7].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[7].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            {/* Reel 9 */}
            <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[8].thumbnail} 
                alt={portfolioProjects[8].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[8].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[8].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>

            {/* Reel 10 */}
            <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-[9/16]">
              <img 
                src={portfolioProjects[9].thumbnail} 
                alt={portfolioProjects[9].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[9].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3">
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[9].title}</h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* YouTube View - Horizontal Grid */}
        {activeView === 'youtube' && (
          <div className="space-y-6 animate-fade-in">
            {/* Featured large video */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-video">
              <img 
                src={portfolioProjects[1].thumbnail} 
                alt={portfolioProjects[1].title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                <span className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-full flex items-center gap-2">
                  <Youtube className="w-4 h-4" />
                  YOUTUBE
                </span>
                <div className="flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full">
                  <TrendingUp className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span className="text-white font-bold text-sm">{portfolioProjects[1].views}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-3">{portfolioProjects[1].title}</h3>
                <p className="text-gray-300 mb-4 text-lg">{portfolioProjects[1].description}</p>
                <div className="flex gap-3">
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[1].tags[0]}</span>
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[1].tags[1]}</span>
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[1].tags[2]}</span>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                <div className="w-24 h-24 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                  <Play className="w-10 h-10 text-black fill-black ml-1" />
                </div>
              </div>
            </div>

            {/* Grid of smaller videos */}
            <div className="grid md:grid-cols-2 gap-6">
              {[3, 5, 6, 7].map((idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer aspect-video">
                  <img 
                    src={portfolioProjects[idx].thumbnail} 
                    alt={portfolioProjects[idx].title}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  
                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                      <Eye className="w-3.5 h-3.5 text-white" />
                      <span className="text-white font-bold text-sm">{portfolioProjects[idx].views}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold text-white mb-2">{portfolioProjects[idx].title}</h3>
                    <p className="text-sm text-gray-300 line-clamp-2">{portfolioProjects[idx].description}</p>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-20 h-20 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Play className="w-8 h-8 text-black fill-black ml-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View more CTA */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => window.open('https://drive.google.com/drive/folders/1v_esWq6zKQ_8syS3csyAMeHyOWS1Z0fG?usp=sharing', '_blank', 'noopener,noreferrer')}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl text-white font-semibold transition-all duration-300 cursor-pointer"
          >
            <span className="text-lg">View All {activeView === 'reels' ? 'Reels' : 'Videos'}</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
