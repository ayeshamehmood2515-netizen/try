import React, { useState } from 'react';
import { portfolioProjects } from '../data/mockData';
import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Commercial', 'Music Video', 'Corporate', 'YouTube', 'Fashion', 'Documentary'];
  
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
    <section id="portfolio" className="py-24 bg-[#0f0715]">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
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
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="grid-item group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-card relative h-full overflow-hidden cursor-pointer">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  
                  {/* Play icon overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-[#d987ff] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                      <ExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-[#1a0b1f] border-t border-[#d987ff]/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="card-heading text-white mb-1 group-hover:text-[#ffd1e7] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[#d987ff] text-sm font-mono uppercase tracking-wider">
                        {project.category}
                      </p>
                    </div>
                  </div>
                  
                  <p className="body-small text-[#aaa] mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="service-button text-xs bg-[#151515] border-[#717171] hover:border-[#d987ff]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-[#d987ff]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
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
