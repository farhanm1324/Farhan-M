import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Star, Calendar, Clock, Terminal, Globe, UserCheck } from 'lucide-react';
import { PORTFOLIO_LIST } from '../data';
import { PortfolioItem } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'YouTube', value: 'youtube' },
    { label: 'Instagram Reels', value: 'instagram-reels' },
    { label: 'Podcast', value: 'podcast' },
    { label: 'Islamic', value: 'islamic' },
    { label: 'Ads', value: 'ads' },
    { label: 'Corporate', value: 'corporate' },
    { label: 'Wedding', value: 'wedding' },
    { label: 'Website Projects', value: 'website' }
  ];

  const filteredItems = activeFilter === 'all'
    ? PORTFOLIO_LIST
    : PORTFOLIO_LIST.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Our Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Curated Creative Achievements
          </h2>
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base leading-relaxed">
            A premium collection of high-retention viral campaigns, beautiful digital products, and cinematic masterpieces tailored for global trust.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 rounded-full text-xs font-medium font-sans tracking-wide transition-all duration-300 cursor-pointer ${
                activeFilter === filter.value
                  ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-black shadow-lg shadow-gold-500/10 scale-105'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(item)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-luxury-slate/20 border border-white/5 hover:border-gold-400/20 transition-all duration-300 relative flex flex-col justify-between"
              >
                {/* Thumbnail Layer */}
                <div className="relative aspect-video overflow-hidden bg-black/40">
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-gold-400 text-black flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </div>
                  </div>
                  
                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 px-2 py-1 rounded bg-black/80 text-[9px] font-mono font-medium text-gold-400 uppercase tracking-widest border border-white/5">
                    {item.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-sm text-gray-200 group-hover:text-gold-400 transition-colors duration-200 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-sans font-light line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold-400" />
                      {item.duration}
                    </span>
                    <span className="text-gray-500">View Details →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-gray-500 font-mono">
            No projects found in this category yet. Stay tuned!
          </div>
        )}

        {/* Project Detail Dialog (Modal Overlay) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-4xl rounded-2xl glass-panel overflow-hidden border border-white/10 shadow-2xl relative my-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-gray-400 hover:text-white border border-white/10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Main Modal Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Left Column: Video Embed Preview / Large Image */}
                  <div className="md:col-span-7 bg-black flex flex-col justify-center relative aspect-video md:aspect-auto md:min-h-[380px]">
                    {selectedProject.videoUrl ? (
                      <iframe
                        src={selectedProject.videoUrl}
                        title={selectedProject.title}
                        className="w-full h-full md:absolute md:inset-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <img
                        src={selectedProject.thumbnailUrl}
                        alt={selectedProject.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Right Column: Project Details & Client Reviews */}
                  <div className="md:col-span-5 p-6 space-y-6 max-h-[550px] overflow-y-auto bg-luxury-dark text-left">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest">
                        {selectedProject.category.replace('-', ' ')}
                      </span>
                      <h3 className="text-xl font-display font-bold text-white">
                        {selectedProject.title}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed font-sans font-light">
                      {selectedProject.description}
                    </p>

                    {/* Metadata specs */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono">PROJECT DURATION</p>
                        <p className="text-xs font-semibold text-white mt-1 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gold-400" />
                          {selectedProject.duration}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono">PRIMARY STACK</p>
                        <p className="text-xs font-semibold text-white mt-1 flex items-center gap-1">
                          <Terminal className="w-3.5 h-3.5 text-blue-400" />
                          {selectedProject.softwareUsed[0] || 'Studio Tools'}
                        </p>
                      </div>
                    </div>

                    {/* Software badges list */}
                    <div className="space-y-2">
                      <p className="text-[10px] text-gray-500 font-mono uppercase">Software & Technologies</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.softwareUsed.map((sw, i) => (
                          <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/5 text-gray-300">
                            {sw}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Client Review Section */}
                    {selectedProject.clientReview && (
                      <div className="p-4 rounded-xl bg-luxury-slate/40 border border-white/5 space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 text-gold-400">
                            {Array.from({ length: selectedProject.clientReview.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                            ))}
                          </div>
                          <span className="text-[9px] font-mono text-gray-500 flex items-center gap-1">
                            <Globe className="w-3 h-3" />
                            {selectedProject.clientReview.country}
                          </span>
                        </div>
                        <p className="text-xs italic text-gray-300 font-sans leading-relaxed">
                          "{selectedProject.clientReview.text}"
                        </p>
                        <p className="text-[10px] text-right text-gray-400 font-semibold flex items-center justify-end gap-1 font-mono">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                          {selectedProject.clientReview.author}
                        </p>
                      </div>
                    )}

                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
