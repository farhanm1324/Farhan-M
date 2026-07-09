import { motion } from 'motion/react';
import { Video, Code, Palette, CheckCircle2 } from 'lucide-react';
import { SERVICES_LIST } from '../data';

interface ServicesProps {
  onNavigate: (section: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-950/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Our Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Elite Digital Creative Solutions
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-gold-600 to-transparent mx-auto" />
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base leading-relaxed">
            From viral frame pacing to robust high-performance codebase assemblies, we craft visual masterpieces that command market authority.
          </p>
        </div>

        {/* Bento Service Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Pillar 1: Video Editing */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-white/5 bg-luxury-slate/40 hover:border-gold-400/20 transition-all duration-300 p-6 flex flex-col justify-between group h-full relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-blue-500 to-gold-400" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors duration-300">
                  <Video className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Video Post-Production</h3>
                  <p className="text-[10px] font-mono text-gold-400 tracking-wider">PREMIERE • DAVINCI RESOLVE • AFTER EFFECTS</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Cinema-grade cutting, rhythmic multi-cam stitching, precision subtitle alignment, and immersive sound mapping designed to maximize organic retention.
              </p>

              <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES_LIST.video.map((service, i) => (
                  <div key={i} className="flex items-start gap-2 group/item">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5 transition-transform duration-200 group-hover/item:scale-110" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-200">{service.name}</p>
                      <p className="text-[9px] text-gray-500 leading-tight mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => onNavigate('order')}
              className="mt-8 w-full py-2.5 rounded-lg bg-white/5 group-hover:bg-gold-500/10 border border-white/10 group-hover:border-gold-400/30 text-xs text-gray-300 group-hover:text-white font-medium transition-all duration-300 cursor-pointer text-center"
            >
              Order Video Editing
            </button>
          </motion.div>

          {/* Pillar 2: Website Development */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-white/5 bg-luxury-slate/40 hover:border-gold-400/20 transition-all duration-300 p-6 flex flex-col justify-between group h-full relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-gold-400 to-gold-600" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-400/20 group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Code className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Website Engineering</h3>
                  <p className="text-[10px] font-mono text-gold-400 tracking-wider">REACT • VITE • TAILWIND • NODE.JS</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                High-performance, secure digital products engineered with premium interactions, responsive design scaling, and verified top-tier Lighthouse index grades.
              </p>

              <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES_LIST.web.map((service, i) => (
                  <div key={i} className="flex items-start gap-2 group/item">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-200">{service.name}</p>
                      <p className="text-[9px] text-gray-500 leading-tight mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => onNavigate('order')}
              className="mt-8 w-full py-2.5 rounded-lg bg-white/5 group-hover:bg-gold-500/10 border border-white/10 group-hover:border-gold-400/30 text-xs text-gray-300 group-hover:text-white font-medium transition-all duration-300 cursor-pointer text-center"
            >
              Order Web Development
            </button>
          </motion.div>

          {/* Pillar 3: Graphic Design */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-2xl border border-white/5 bg-luxury-slate/40 hover:border-gold-400/20 transition-all duration-300 p-6 flex flex-col justify-between group h-full relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-gold-600 to-purple-600" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors duration-300">
                  <Palette className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Graphic Brand Kits</h3>
                  <p className="text-[10px] font-mono text-gold-400 tracking-wider">ILLUSTRATOR • PHOTOSHOP • BRANDING</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Ultra-high-click CTR thumbnails, modern logos, typographic brand systems, and post banners formulated for immediate authority recognition.
              </p>

              <div className="pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES_LIST.design.map((service, i) => (
                  <div key={i} className="flex items-start gap-2 group/item">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-200">{service.name}</p>
                      <p className="text-[9px] text-gray-500 leading-tight mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => onNavigate('order')}
              className="mt-8 w-full py-2.5 rounded-lg bg-white/5 group-hover:bg-gold-500/10 border border-white/10 group-hover:border-gold-400/30 text-xs text-gray-300 group-hover:text-white font-medium transition-all duration-300 cursor-pointer text-center"
            >
              Order Graphic Design
            </button>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
