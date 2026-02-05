import React, { useState } from 'react';
import { portfolioProjects } from '../data/mockData';
import { ExternalLink } from 'lucide-react';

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
    <section id="portfolio" className="py-24 bg-[#0f0715] scroll-animate">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16 scroll-animate-blur">
          <h2 className="section-heading text-white mb-4">
            Featured Projects
          </h2>
          <p className="body-large text-[#aaa] max-w-2xl mx-auto mb-8">
            A showcase of premium edits across diverse niches, each crafted with precision and creative vision
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setFilter('All')} className={`service-button transition-all duration-300 ${filter === 'All' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>All</button>
            <button onClick={() => setFilter('Commercial')} className={`service-button transition-all duration-300 ${filter === 'Commercial' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Commercial</button>
            <button onClick={() => setFilter('Music Video')} className={`service-button transition-all duration-300 ${filter === 'Music Video' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Music Video</button>
            <button onClick={() => setFilter('Corporate')} className={`service-button transition-all duration-300 ${filter === 'Corporate' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Corporate</button>
            <button onClick={() => setFilter('YouTube')} className={`service-button transition-all duration-300 ${filter === 'YouTube' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>YouTube</button>
            <button onClick={() => setFilter('Fashion')} className={`service-button transition-all duration-300 ${filter === 'Fashion' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Fashion</button>
            <button onClick={() => setFilter('Documentary')} className={`service-button transition-all duration-300 ${filter === 'Documentary' ? 'bg-[#d987ff] border-[#d987ff]' : 'bg-transparent border-[#717171] text-[#aaa] hover:border-[#d987ff] hover:text-white'}`}>Documentary</button>
          </div>
        </div>

        {/* Portfolio grid */}
        <div className="portfolio-grid">
          {filteredProjects.length > 0 && filteredProjects[0] && (
            <div className="grid-item group stagger-item"
              style={{ animationDelay: '0s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[0].thumbnail} alt={filteredProjects[0].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[0].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[0].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[0].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[0].tags && filteredProjects[0].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[0].tags[0]}</span>}
                    {filteredProjects[0].tags && filteredProjects[0].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[0].tags[1]}</span>}
                    {filteredProjects[0].tags && filteredProjects[0].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[0].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 1 && filteredProjects[1] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.1s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[1].thumbnail} alt={filteredProjects[1].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[1].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[1].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[1].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[1].tags && filteredProjects[1].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[1].tags[0]}</span>}
                    {filteredProjects[1].tags && filteredProjects[1].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[1].tags[1]}</span>}
                    {filteredProjects[1].tags && filteredProjects[1].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[1].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 2 && filteredProjects[2] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.2s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[2].thumbnail} alt={filteredProjects[2].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[2].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[2].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[2].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[2].tags && filteredProjects[2].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[2].tags[0]}</span>}
                    {filteredProjects[2].tags && filteredProjects[2].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[2].tags[1]}</span>}
                    {filteredProjects[2].tags && filteredProjects[2].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[2].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {/* Continue for projects 3-7 with same pattern */}
          {filteredProjects.length > 3 && filteredProjects[3] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.3s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[3].thumbnail} alt={filteredProjects[3].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[3].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[3].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[3].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[3].tags && filteredProjects[3].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[3].tags[0]}</span>}
                    {filteredProjects[3].tags && filteredProjects[3].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[3].tags[1]}</span>}
                    {filteredProjects[3].tags && filteredProjects[3].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[3].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 4 && filteredProjects[4] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.4s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[4].thumbnail} alt={filteredProjects[4].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[4].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[4].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[4].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[4].tags && filteredProjects[4].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[4].tags[0]}</span>}
                    {filteredProjects[4].tags && filteredProjects[4].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[4].tags[1]}</span>}
                    {filteredProjects[4].tags && filteredProjects[4].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[4].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 5 && filteredProjects[5] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.5s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[5].thumbnail} alt={filteredProjects[5].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[5].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[5].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[5].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[5].tags && filteredProjects[5].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[5].tags[0]}</span>}
                    {filteredProjects[5].tags && filteredProjects[5].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[5].tags[1]}</span>}
                    {filteredProjects[5].tags && filteredProjects[5].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[5].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 6 && filteredProjects[6] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.6s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[6].thumbnail} alt={filteredProjects[6].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[6].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[6].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[6].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[6].tags && filteredProjects[6].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[6].tags[0]}</span>}
                    {filteredProjects[6].tags && filteredProjects[6].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[6].tags[1]}</span>}
                    {filteredProjects[6].tags && filteredProjects[6].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[6].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
          
          {filteredProjects.length > 7 && filteredProjects[7] && (
            <div className="grid-item group stagger-item" style={{ animationDelay: '0.7s' }}>
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img src={filteredProjects[7].thumbnail} alt={filteredProjects[7].title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">{filteredProjects[7].title}</h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">{filteredProjects[7].category}</p>
                    </div>
                  </div>
                  <p className="body-small text-[#aaa] mb-4">{filteredProjects[7].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {filteredProjects[7].tags && filteredProjects[7].tags[0] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[7].tags[0]}</span>}
                    {filteredProjects[7].tags && filteredProjects[7].tags[1] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[7].tags[1]}</span>}
                    {filteredProjects[7].tags && filteredProjects[7].tags[2] && <span className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]">{filteredProjects[7].tags[2]}</span>}
                  </div>
                </div>
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          )}
        </div>

        {/* Note */}
        <p className="text-center text-[#717171] text-sm mt-12">
          Click on projects to view actual video work (links to be added)
        </p>
      </div>
    </section>
  );
};

export default Portfolio;
