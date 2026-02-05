import React, { useState } from 'react';
import { portfolioProjects } from '../data/mockData';
import { Play, Eye, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  
  let filteredProjects = portfolioProjects;
  if (filter !== 'All') {
    filteredProjects = [];
    for (let i = 0; i < portfolioProjects.length; i++) {
      if (portfolioProjects[i].category === filter) {
        filteredProjects.push(portfolioProjects[i]);
      }
    }
  }

  return (
    <section id="portfolio" className="py-24 relative scroll-animate overflow-hidden">
      {/* Glowing background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#d987ff] rounded-full filter blur-[150px] animate-glow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#ff84e4] rounded-full filter blur-[150px] animate-glow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 scroll-animate-blur">
          <h2 className="section-heading text-white mb-4 drop-shadow-lg">
            Viral Content Portfolio
          </h2>
          <p className="body-large text-[#ddd] max-w-2xl mx-auto mb-8 drop-shadow-md">
            From Instagram reels that break the internet to podcasts that captivate audiences—here's what happens when creativity meets strategy
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setFilter('All')} className={`service-button transition-all duration-300 ${filter === 'All' ? 'bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 text-white' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>All</button>
            <button onClick={() => setFilter('Instagram Reel')} className={`service-button transition-all duration-300 ${filter === 'Instagram Reel' ? 'bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 text-white' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Instagram Reels</button>
            <button onClick={() => setFilter('YouTube')} className={`service-button transition-all duration-300 ${filter === 'YouTube' ? 'bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 text-white' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>YouTube</button>
            <button onClick={() => setFilter('Podcast')} className={`service-button transition-all duration-300 ${filter === 'Podcast' ? 'bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 text-white' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Podcasts</button>
          </div>
        </div>

        {/* Reels grid - Instagram-like layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProjects.length > 0 && filteredProjects[0] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[0].thumbnail} alt={filteredProjects[0].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              
              {/* Play overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[0].views}</span>
                  {parseFloat(filteredProjects[0].views) > 1 && (
                    <TrendingUp className="w-4 h-4 text-[#d987ff]" />
                  )}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[0].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[0].description}</p>
              </div>

              {/* Category badge */}
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[0].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 1 && filteredProjects[1] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[1].thumbnail} alt={filteredProjects[1].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[1].views}</span>
                  {parseFloat(filteredProjects[1].views) > 0.5 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[1].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[1].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[1].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 2 && filteredProjects[2] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[2].thumbnail} alt={filteredProjects[2].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[2].views}</span>
                  {parseFloat(filteredProjects[2].views) > 0.1 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[2].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[2].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[2].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 3 && filteredProjects[3] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[3].thumbnail} alt={filteredProjects[3].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[3].views}</span>
                  {parseFloat(filteredProjects[3].views) > 1 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[3].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[3].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[3].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 4 && filteredProjects[4] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[4].thumbnail} alt={filteredProjects[4].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[4].views}</span>
                  {parseFloat(filteredProjects[4].views) > 1 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[4].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[4].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[4].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 5 && filteredProjects[5] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[5].thumbnail} alt={filteredProjects[5].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[5].views}</span>
                  {parseFloat(filteredProjects[5].views) > 0.3 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[5].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[5].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[5].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 6 && filteredProjects[6] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[6].thumbnail} alt={filteredProjects[6].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[6].views}</span>
                  {parseFloat(filteredProjects[6].views) > 1 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[6].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[6].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[6].category}
                </span>
              </div>
            </div>
          )}

          {filteredProjects.length > 7 && filteredProjects[7] && (
            <div className="group stagger-item relative aspect-[9/16] overflow-hidden rounded-xl cursor-pointer transform hover:scale-105 transition-all duration-300">
              <img src={filteredProjects[7].thumbnail} alt={filteredProjects[7].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d987ff] to-[#ff84e4] flex items-center justify-center shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-sm">{filteredProjects[7].views}</span>
                  {parseFloat(filteredProjects[7].views) > 0.3 && <TrendingUp className="w-4 h-4 text-[#d987ff]" />}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{filteredProjects[7].title}</h3>
                <p className="text-[#aaa] text-xs line-clamp-2">{filteredProjects[7].description}</p>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-3 py-1 bg-gradient-to-r from-[#d987ff] to-[#ff84e4] text-white text-xs font-semibold rounded-full">
                  {filteredProjects[7].category}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 scroll-animate-scale">
          <p className="text-[#ddd] mb-6 drop-shadow-md">Want to see more? Each reel is crafted with precision to maximize engagement</p>
          <button className="cta-button bg-gradient-to-r from-[#d987ff] to-[#ff84e4] border-0 hover:shadow-2xl hover:shadow-[#d987ff]/50">
            View Full Portfolio on Instagram
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
