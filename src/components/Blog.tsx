import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Clock, Calendar, User, Eye, ArrowRight, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filterTag, setFilterTag] = useState<string>('all');

  const tags = ['all', 'Video Editing', 'Website Development', 'Content Creation'];

  const filteredPosts = filterTag === 'all'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === filterTag);

  return (
    <section id="blog" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative border-t border-white/5 text-left">
      <div className="max-w-7xl w-full mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Creator Intel</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            SEO-Optimized Media Insights
          </h2>
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Discover visual storytelling techniques, dynamic interface paradigms, and high-retention structural algorithms curated by MF Studio.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!selectedPost ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Category tags */}
              <div className="flex flex-wrap justify-center gap-2">
                {tags.map(t => (
                  <button
                    key={t}
                    onClick={() => setFilterTag(t)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      filterTag === t 
                        ? 'bg-gold-500 text-black font-semibold' 
                        : 'bg-white/5 text-gray-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className="group cursor-pointer rounded-2xl overflow-hidden bg-luxury-slate/20 border border-white/5 hover:border-gold-500/20 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Header Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 px-2 py-0.5 rounded bg-black/80 text-[9px] font-mono text-gold-400 uppercase tracking-widest border border-white/5">
                        {post.category}
                      </span>
                    </div>


                    {/* Content details */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 font-mono">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                        </div>
                        <h3 className="text-base font-display font-bold text-gray-200 group-hover:text-gold-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-xs text-gray-400 font-sans font-light line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500 font-mono font-bold uppercase">
                        <span className="flex items-center gap-1 text-gray-400"><User className="w-3.5 h-3.5 text-gold-400" /> Faisal Al-Saeed</span>
                        <span className="text-gold-400 group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-1">Read Post <ArrowRight className="w-3.5 h-3.5" /></span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Selected Reading Mode Panel */
            <motion.div
              key="reading"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl w-full mx-auto space-y-8 glass-panel border border-white/5 rounded-2xl p-6 sm:p-10"
            >
              {/* Back to list trigger */}
              <button
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-gold-500/10 border border-white/5 hover:border-gold-400/25 text-xs text-gray-300 hover:text-white transition-all cursor-pointer font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Editorial Hub</span>
              </button>

              <div className="space-y-4">
                <span className="inline-flex px-2.5 py-1 rounded bg-gold-400/10 text-gold-400 text-[10px] font-mono uppercase tracking-widest font-semibold border border-gold-400/10">
                  {selectedPost.category}
                </span>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight leading-tight">
                  {selectedPost.title}
                </h1>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-mono pt-2 border-b border-white/5 pb-4">
                  <span className="flex items-center gap-1.5 text-gray-300"><User className="w-4 h-4 text-gold-400" /> Faisal Al-Saeed</span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {selectedPost.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {selectedPost.readTime} reading time</span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5"><Eye className="w-4 h-4" /> 2.8k reads</span>
                </div>
              </div>

              {/* Cover Banner */}
              <div className="aspect-[21/9] rounded-xl overflow-hidden bg-black/40">
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Printable Body Content */}
              <div className="prose prose-invert max-w-none text-gray-300 text-xs sm:text-sm leading-relaxed space-y-6 font-sans font-light">
                <p className="text-sm font-semibold text-white italic border-l-2 border-gold-500 pl-4 py-1 leading-relaxed">
                  "{selectedPost.summary}"
                </p>
                {selectedPost.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* End Card */}
              <div className="pt-8 border-t border-white/5 flex justify-between items-center text-xs text-gray-500 font-mono">
                <span>© {new Date().getFullYear()} MF Studio Productions.</span>
                <button
                  onClick={() => alert("Copied editorial link to clipboard!")}
                  className="flex items-center gap-1.5 hover:text-gold-400 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" /> Share Article
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
