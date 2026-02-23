import React, { useState, useRef, useEffect } from 'react';
import { portfolioProjects } from '../data/mockData';
import { Play, Eye, TrendingUp, ArrowUpRight, Instagram, Youtube, Volume2, VolumeX, X } from 'lucide-react';

// Video Card Component
const VideoReelCard = ({ project, isLarge = false, isActive, isBlurred, onSelect, onDeselect }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  // Handle loop for non-active videos (first 4 seconds only)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !project.isVideo) return;

    const handleTimeUpdate = () => {
      // Only loop at 4 seconds if NOT active
      if (!isActive && video.currentTime >= 4) {
        video.currentTime = 0;
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, [project.isVideo, isActive]);

  // Auto-play on mount and handle active state
  useEffect(() => {
    const video = videoRef.current;
    if (video && project.isVideo) {
      if (isActive) {
        video.currentTime = 0;
        video.muted = false;
        setIsMuted(false);
        video.play().catch(() => {});
      } else {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      }
    }
  }, [project.isVideo, isActive]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (isActive) {
      onDeselect();
    } else {
      onSelect(project.id);
    }
  };

  if (isLarge) {
    return (
      <div 
        className={`col-span-1 md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl bg-black border transition-all duration-500 cursor-pointer aspect-[9/16] md:aspect-auto ${
          isActive 
            ? 'border-purple-500 ring-4 ring-purple-500/50 z-50 scale-105' 
            : isBlurred 
              ? 'border-white/5 blur-sm opacity-40 scale-95' 
              : 'border-white/10 hover:border-purple-500/50'
        }`}
        onClick={handleClick}
      >
        {project.isVideo ? (
          <video 
            ref={videoRef}
            src={project.videoUrl}
            className="absolute inset-0 w-full h-full object-cover"
            muted={isMuted}
            loop={isActive}
            playsInline
            autoPlay
          />
        ) : (
          <img 
            src={project.thumbnail} 
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />
        
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between pointer-events-none">
          <span className="px-3 py-1.5 bg-purple-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
            <Instagram className="w-3.5 h-3.5" />
            REEL
          </span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
              <TrendingUp className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span className="text-white font-bold text-xs">{project.views}</span>
            </div>
          </div>
        </div>

        {/* Mute/Unmute & Close indicator */}
        {project.isVideo && (
          <div className="absolute top-4 right-4 mt-10 flex flex-col gap-2 pointer-events-none">
            <div className="p-2 bg-black/60 backdrop-blur-md rounded-full">
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-white" />
              ) : (
                <Volume2 className="w-4 h-4 text-purple-400" />
              )}
            </div>
            {isActive && (
              <div className="p-2 bg-red-500/80 backdrop-blur-md rounded-full pointer-events-auto" onClick={handleClick}>
                <X className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
          <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
          <p className="text-sm text-gray-300 mb-3">{project.description}</p>
          <div className="flex gap-2 flex-wrap">
            <span className="text-xs text-white/80 px-2 py-1 bg-white/10 rounded-full backdrop-blur-sm">{project.tags[0]}</span>
            <span className="text-xs text-white/80 px-2 py-1 bg-white/10 rounded-full backdrop-blur-sm">{project.tags[1]}</span>
          </div>
        </div>

        {/* Click hint */}
        {project.isVideo && !isActive && !isBlurred && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="px-4 py-2 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm font-medium">
              Click to play full video
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`group relative overflow-hidden rounded-2xl bg-black border transition-all duration-500 cursor-pointer aspect-[9/16] ${
        isActive 
          ? 'border-purple-500 ring-4 ring-purple-500/50 z-50 scale-110' 
          : isBlurred 
            ? 'border-white/5 blur-sm opacity-40 scale-95' 
            : 'border-white/10 hover:border-purple-500/50'
      }`}
      onClick={handleClick}
    >
      {project.isVideo ? (
        <video 
          ref={videoRef}
          src={project.videoUrl}
          className="absolute inset-0 w-full h-full object-cover"
          muted={isMuted}
          loop={isActive}
          playsInline
          autoPlay
        />
      ) : (
        <img 
          src={project.thumbnail} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      
      <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-black/60 backdrop-blur-md rounded-full">
          <Eye className="w-3 h-3 text-white" />
          <span className="text-white font-bold text-xs">{project.views}</span>
        </div>
        <div className="flex items-center gap-1">
          {project.isVideo && (
            <div className="p-1.5 bg-black/60 backdrop-blur-md rounded-full">
              {isMuted ? (
                <VolumeX className="w-3 h-3 text-white" />
              ) : (
                <Volume2 className="w-3 h-3 text-purple-400" />
              )}
            </div>
          )}
          {isActive && (
            <div className="p-1.5 bg-red-500/80 backdrop-blur-md rounded-full">
              <X className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none">
        <h3 className="text-sm font-bold text-white mb-1">{project.title}</h3>
      </div>

      {!project.isVideo && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-6 h-6 text-black fill-black ml-0.5" />
          </div>
        </div>
      )}
    </div>
  );
};

const Portfolio = () => {
  const [activeView, setActiveView] = useState('reels');
  const [activeVideoId, setActiveVideoId] = useState(null);

  const handleSelectVideo = (id) => {
    setActiveVideoId(id);
  };

  const handleDeselectVideo = () => {
    setActiveVideoId(null);
  };

  // Click outside to deselect
  const handleContainerClick = (e) => {
    if (e.target === e.currentTarget) {
      setActiveVideoId(null);
    }
  };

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
            onClick={() => { setActiveView('reels'); setActiveVideoId(null); }}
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
              9
            </div>
          </button>

          <button
            onClick={() => { setActiveView('youtube'); setActiveVideoId(null); }}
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
              5
            </div>
          </button>
        </div>

        {/* Reels View - Vertical Grid */}
        {activeView === 'reels' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in" onClick={handleContainerClick}>
            {/* Reel 1 - Large (Promotional Ad) */}
            <VideoReelCard 
              project={portfolioProjects[0]} 
              isLarge={true} 
              isActive={activeVideoId === portfolioProjects[0].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[0].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 2 - Educational */}
            <VideoReelCard 
              project={portfolioProjects[1]} 
              isActive={activeVideoId === portfolioProjects[1].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[1].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 3 - Faceless */}
            <VideoReelCard 
              project={portfolioProjects[2]} 
              isActive={activeVideoId === portfolioProjects[2].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[2].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 4 - ByMaximise Style */}
            <VideoReelCard 
              project={portfolioProjects[3]} 
              isActive={activeVideoId === portfolioProjects[3].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[3].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 5 - Finance Educational */}
            <VideoReelCard 
              project={portfolioProjects[4]} 
              isActive={activeVideoId === portfolioProjects[4].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[4].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 6 - Highlight Reel */}
            <VideoReelCard 
              project={portfolioProjects[5]} 
              isActive={activeVideoId === portfolioProjects[5].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[5].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 7 - Real Estate */}
            <VideoReelCard 
              project={portfolioProjects[6]} 
              isActive={activeVideoId === portfolioProjects[6].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[6].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 8 - Talking Head */}
            <VideoReelCard 
              project={portfolioProjects[7]} 
              isActive={activeVideoId === portfolioProjects[7].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[7].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
            
            {/* Reel 9 - UGC Ad */}
            <VideoReelCard 
              project={portfolioProjects[8]} 
              isActive={activeVideoId === portfolioProjects[8].id}
              isBlurred={activeVideoId !== null && activeVideoId !== portfolioProjects[8].id}
              onSelect={handleSelectVideo}
              onDeselect={handleDeselectVideo}
            />
          </div>
        )}

        {/* YouTube View - Horizontal Grid */}
        {activeView === 'youtube' && (
          <div className="space-y-8 animate-fade-in">
            {/* Featured YouTube Video - Podcast Trailer (Self-hosted) */}
            <div 
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border transition-all duration-500 cursor-pointer aspect-video ${
                activeVideoId === 10 
                  ? 'border-purple-500 ring-4 ring-purple-500/50 z-50' 
                  : activeVideoId !== null 
                    ? 'border-white/5 blur-sm opacity-40' 
                    : 'border-white/10 hover:border-purple-500/50'
              }`}
              onClick={() => activeVideoId === 10 ? setActiveVideoId(null) : setActiveVideoId(10)}
            >
              {activeVideoId === 10 ? (
                <video 
                  src={portfolioProjects[9].videoUrl}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  controls
                  playsInline
                />
              ) : (
                <img 
                  src={portfolioProjects[9].thumbnail} 
                  alt={portfolioProjects[9].title}
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
              )}
              <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent ${activeVideoId === 10 ? 'opacity-0' : ''}`} />
              
              <div className={`absolute top-6 left-6 right-6 flex items-start justify-between ${activeVideoId === 10 ? 'opacity-0' : ''}`}>
                <span className="px-4 py-2 bg-purple-600 text-white text-sm font-bold rounded-full flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  PODCAST TRAILER
                </span>
                <div className="flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full">
                  <TrendingUp className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span className="text-white font-bold text-sm">{portfolioProjects[9].views}</span>
                </div>
              </div>

              <div className={`absolute bottom-0 left-0 right-0 p-8 ${activeVideoId === 10 ? 'opacity-0' : ''}`}>
                <h3 className="text-3xl font-bold text-white mb-3">{portfolioProjects[9].title}</h3>
                <p className="text-gray-300 mb-4 text-lg">{portfolioProjects[9].description}</p>
                <div className="flex gap-3">
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[9].tags[0]}</span>
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[9].tags[1]}</span>
                  <span className="text-sm text-white/80 px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm">{portfolioProjects[9].tags[2]}</span>
                </div>
              </div>

              {activeVideoId !== 10 && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="w-24 h-24 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-10 h-10 text-black fill-black ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* YouTube Links Grid - 4 videos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Gaming Video 1 */}
              <a 
                href="https://www.youtube.com/watch?v=vnDlZpLd_jc"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-white/10 hover:border-red-500/50 transition-all duration-500 cursor-pointer aspect-video ${
                  activeVideoId !== null ? 'blur-sm opacity-40' : ''
                }`}
                data-testid="youtube-gaming-1"
              >
                <img 
                  src="https://img.youtube.com/vi/vnDlZpLd_jc/maxresdefault.jpg"
                  alt="Gaming Highlights"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5" />
                    GAMING
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                    <TrendingUp className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                    <span className="text-white font-bold text-xs">1.8M</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-2">Gaming Highlights</h3>
                  <p className="text-sm text-gray-300">High-energy gaming montage with epic moments</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </a>

              {/* Gaming Video 2 */}
              <a 
                href="https://youtu.be/ZRMqlADTJMU"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-white/10 hover:border-red-500/50 transition-all duration-500 cursor-pointer aspect-video ${
                  activeVideoId !== null ? 'blur-sm opacity-40' : ''
                }`}
                data-testid="youtube-gaming-2"
              >
                <img 
                  src="https://img.youtube.com/vi/ZRMqlADTJMU/maxresdefault.jpg"
                  alt="Gaming Compilation"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5" />
                    GAMING
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                    <TrendingUp className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                    <span className="text-white font-bold text-xs">950K</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-2">Gaming Compilation</h3>
                  <p className="text-sm text-gray-300">Best gaming moments with smooth transitions</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </a>

              {/* Educational Video */}
              <a 
                href="https://www.youtube.com/watch?v=vtyMuOxFZvs"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-white/10 hover:border-blue-500/50 transition-all duration-500 cursor-pointer aspect-video ${
                  activeVideoId !== null ? 'blur-sm opacity-40' : ''
                }`}
                data-testid="youtube-educational"
              >
                <img 
                  src="https://img.youtube.com/vi/vtyMuOxFZvs/maxresdefault.jpg"
                  alt="Educational Content"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5" />
                    EDUCATIONAL
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                    <span className="text-white font-bold text-xs">2.1M</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-2">Educational Content</h3>
                  <p className="text-sm text-gray-300">Engaging educational video with clear visuals</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </a>

              {/* Vlog Video */}
              <a 
                href="https://www.youtube.com/watch?v=a_XZRcx5M60"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-900/20 to-teal-900/20 border border-white/10 hover:border-green-500/50 transition-all duration-500 cursor-pointer aspect-video ${
                  activeVideoId !== null ? 'blur-sm opacity-40' : ''
                }`}
                data-testid="youtube-vlog"
              >
                <img 
                  src="https://img.youtube.com/vi/a_XZRcx5M60/maxresdefault.jpg"
                  alt="Vlog Edit"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5" />
                    VLOG
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full">
                    <TrendingUp className="w-3.5 h-3.5 text-green-400 animate-pulse" />
                    <span className="text-white font-bold text-xs">1.5M</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-2">Vlog Edit</h3>
                  <p className="text-sm text-gray-300">Professional vlog with storytelling & color grading</p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                  <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        )}

        {/* View more CTA */}
        <div className="mt-16 text-center">
          <a 
            href="https://drive.google.com/drive/folders/1v_esWq6zKQ_8syS3csyAMeHyOWS1Z0fG?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl text-white font-semibold transition-all duration-300"
            data-testid="view-all-portfolio-btn"
          >
            <span className="text-lg">View All {activeView === 'reels' ? 'Reels' : 'Videos'}</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
