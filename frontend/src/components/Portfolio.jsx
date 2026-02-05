import React from 'react';
import { portfolioProjects } from '../data/mockData';
import { Play, Eye, TrendingUp, ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="mb-20 max-w-4xl">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Content That <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Goes Viral</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            From Instagram reels hitting millions of views to podcasts that captivate audiences—here's proof that strategy meets creativity.
          </p>
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Large featured project */}
          <div className="col-span-12 md:col-span-8 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[600px]">
            <img 
              src={portfolioProjects[0].thumbnail} 
              alt={portfolioProjects[0].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-4 py-2 bg-purple-500 text-white text-sm font-semibold rounded-full">
                  {portfolioProjects[0].category}
                </span>
                <div className="flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{portfolioProjects[0].views}</span>
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white mb-2">{portfolioProjects[0].title}</h3>
                <p className="text-gray-300 mb-4">{portfolioProjects[0].description}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 px-3 py-1 border border-white/20 rounded-full">{portfolioProjects[0].tags[0]}</span>
                  <span className="text-xs text-gray-400 px-3 py-1 border border-white/20 rounded-full">{portfolioProjects[0].tags[1]}</span>
                  <span className="text-xs text-gray-400 px-3 py-1 border border-white/20 rounded-full">{portfolioProjects[0].tags[2]}</span>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300">
                <Play className="w-8 h-8 text-black fill-black ml-1" />
              </div>
            </div>
          </div>

          {/* Medium project 1 */}
          <div className="col-span-12 md:col-span-4 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[600px]">
            <img 
              src={portfolioProjects[1].thumbnail} 
              alt={portfolioProjects[1].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-3 py-1 bg-pink-500 text-white text-xs font-semibold rounded-full">
                  {portfolioProjects[1].category}
                </span>
                <div className="flex items-center gap-1 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[1].views}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{portfolioProjects[1].title}</h3>
                <p className="text-sm text-gray-300 mb-3 line-clamp-2">{portfolioProjects[1].description}</p>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-6 h-6 text-black fill-black ml-1" />
              </div>
            </div>
          </div>

          {/* Small project 1 */}
          <div className="col-span-6 md:col-span-3 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[300px]">
            <img 
              src={portfolioProjects[2].thumbnail} 
              alt={portfolioProjects[2].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-2 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full">
                  {portfolioProjects[2].category}
                </span>
                <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[2].views}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[2].title}</h3>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-5 h-5 text-black fill-black ml-0.5" />
              </div>
            </div>
          </div>

          {/* Small project 2 */}
          <div className="col-span-6 md:col-span-3 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[300px]">
            <img 
              src={portfolioProjects[3].thumbnail} 
              alt={portfolioProjects[3].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-2 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full">
                  {portfolioProjects[3].category}
                </span>
                <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[3].views}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[3].title}</h3>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-5 h-5 text-black fill-black ml-0.5" />
              </div>
            </div>
          </div>

          {/* Small project 3 */}
          <div className="col-span-6 md:col-span-3 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[300px]">
            <img 
              src={portfolioProjects[4].thumbnail} 
              alt={portfolioProjects[4].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-2 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full">
                  {portfolioProjects[4].category}
                </span>
                <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[4].views}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[4].title}</h3>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-5 h-5 text-black fill-black ml-0.5" />
              </div>
            </div>
          </div>

          {/* Small project 4 */}
          <div className="col-span-6 md:col-span-3 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-white/10 hover:border-purple-500/50 transition-all duration-500 cursor-pointer h-[300px]">
            <img 
              src={portfolioProjects[5].thumbnail} 
              alt={portfolioProjects[5].title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            
            <div className="absolute inset-0 p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="px-2 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full">
                  {portfolioProjects[5].category}
                </span>
                <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                  <Eye className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-xs">{portfolioProjects[5].views}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">{portfolioProjects[5].title}</h3>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-5 h-5 text-black fill-black ml-0.5" />
              </div>
            </div>
          </div>
        </div>

        {/* View more */}
        <div className="mt-16 text-center">
          <button className="group inline-flex items-center gap-2 text-white hover:text-purple-400 transition-colors duration-300">
            <span className="text-lg font-semibold">View All Projects</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
