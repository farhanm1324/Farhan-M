import { motion } from 'motion/react';
import { Play, Calendar, Sparkles, Monitor, Layers, Video, Palette } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
  onSetClientTab: (tab: string) => void;
}

export default function Hero({ onNavigate, onSetClientTab }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden bg-luxury-dark select-none">
      {/* Studio Ambient Backlighting and Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-blue-950/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-yellow-950/15 blur-[100px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Brand Pitch & Copy */}
        <div className="lg:col-span-7 text-left space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/5 text-xs text-gold-400 font-medium tracking-wide uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>The Cinematic Digital Agency</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.1]"
            >
              We Turn Your Ideas <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-400 to-gold-600">
                Into Viral Content.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base sm:text-lg max-w-xl font-sans font-light leading-relaxed"
            >
              Professional Video Editing, Motion Graphics, Website Development & Social Media Branding. Crafted to capture attention, build trust, and drive high-volume client conversion.
            </motion.p>
          </div>

          {/* Action buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={() => onNavigate('order')}
              id="hero-get-started-btn"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-gold-600/20 cursor-pointer flex items-center gap-2"
            >
              <span>Get Started</span>
              <Sparkles className="w-4 h-4 text-black" />
            </button>

            <button
              onClick={() => onNavigate('booking')}
              id="hero-book-btn"
              className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-gold-400/30 text-white font-medium text-sm transition-all duration-300 hover:bg-white/10 cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Book a Project</span>
            </button>

            <button
              onClick={() => onNavigate('portfolio')}
              id="hero-view-portfolio-btn"
              className="px-5 py-3.5 rounded-xl text-gray-300 hover:text-white font-medium text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5"
            >
              <span>View Portfolio</span>
              <span className="text-gold-400 text-lg">→</span>
            </button>
          </motion.div>

          {/* Key Trust Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-6 border-t border-white/5 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">10M+</p>
              <p className="text-xs text-gray-500 font-sans mt-0.5">Organic Views</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">99.2%</p>
              <p className="text-xs text-gray-500 font-sans mt-0.5">Satisfied Clients</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white tracking-tight">24-Hr</p>
              <p className="text-xs text-gray-500 font-sans mt-0.5">Avg. Response</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Cinematic Video Editor Suite Simulator */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative w-full h-[380px] sm:h-[450px]"
        >
          {/* Subtle Ambient Behind Glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/20 via-gold-500/10 to-purple-600/20 blur-xl opacity-75" />

          {/* Main Monitor Case */}
          <div className="absolute inset-0 rounded-2xl border border-white/10 glass-panel overflow-hidden flex flex-col shadow-2xl">
            {/* Header bar */}
            <div className="h-10 border-b border-white/5 bg-black/40 px-4 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[10px] text-gray-500 font-mono tracking-widest flex items-center gap-1">
                <Video className="w-3 h-3 text-gold-400" />
                <span>MF_TIMELINE_SEQUENCER_v4.0.0</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
              </div>
            </div>

            {/* Inner Workspace Layout */}
            <div className="flex-1 grid grid-rows-12 gap-1 p-2 bg-black/60">
              
              {/* Top row: Video Preview Monitor + Color Grading Panel */}
              <div className="row-span-7 grid grid-cols-12 gap-1.5">
                
                {/* Simulated Program Monitor */}
                <div className="col-span-7 rounded-lg bg-luxury-slate border border-white/5 relative overflow-hidden flex flex-col justify-center items-center group">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-black/40" />
                  
                  {/* Grid layout on preview */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  {/* Glowing central preview content */}
                  <div className="relative z-10 flex flex-col items-center text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-gold-500/15 border border-gold-400/30 flex items-center justify-center mb-2.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <Play className="w-5 h-5 text-gold-400 ml-0.5 animate-pulse" />
                    </div>
                    <span className="text-[11px] font-mono text-gold-400 uppercase tracking-widest">Active Render Stage</span>
                    <span className="text-[9px] text-gray-500 font-mono mt-0.5">00:02:45:12 / 4K Ultra HD</span>
                  </div>

                  {/* Corner bounds overlay */}
                  <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-white/20" />
                  <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-white/20" />
                  <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-white/20" />
                  <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-white/20" />
                </div>

                {/* Color Wheels / Creative Scopes panel */}
                <div className="col-span-5 rounded-lg bg-luxury-slate/60 border border-white/5 p-2 flex flex-col justify-between">
                  <span className="text-[9px] font-mono text-gray-400 flex items-center gap-1">
                    <Palette className="w-2.5 h-2.5 text-gold-400" /> LUMETRI COLOR CODES
                  </span>
                  
                  <div className="flex justify-center items-center flex-1">
                    <div className="relative w-16 h-16 rounded-full border border-dashed border-white/10 flex items-center justify-center">
                      <div className="absolute w-2 h-2 rounded-full bg-gold-400 -top-1 shadow shadow-gold-500" />
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-blue-500 -right-1" />
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-900/40 via-gold-600/30 to-purple-900/40 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white shadow-lg shadow-white/80" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[8px] font-mono text-gray-500">
                      <span>SATURATION</span>
                      <span className="text-gold-400">142%</span>
                    </div>
                    <div className="h-1 rounded bg-black/40 overflow-hidden">
                      <div className="h-full w-[72%] bg-gold-500 rounded" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle row: Audio Waveforms & Keyframes */}
              <div className="row-span-2 rounded-lg bg-luxury-slate/40 border border-white/5 p-2 flex items-center gap-3">
                <div className="text-[9px] font-mono text-gray-400 w-12 shrink-0 flex items-center gap-1">
                  <Layers className="w-2.5 h-2.5 text-gold-400" /> AUDIO_L
                </div>
                <div className="flex-1 flex items-end justify-between h-6 px-1 bg-black/30 rounded">
                  {Array.from({ length: 28 }).map((_, i) => {
                    const height = [40, 75, 50, 90, 30, 60, 45, 80, 20, 70, 85, 40, 60, 50, 95, 30, 45, 75, 60, 90, 20, 50, 80, 40, 65, 35, 70, 45][i];
                    return (
                      <div 
                        key={i} 
                        style={{ height: `${height}%` }} 
                        className={`w-0.5 rounded-t-sm transition-all duration-300 ${i % 3 === 0 ? 'bg-gold-400' : 'bg-blue-500'}`} 
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bottom row: Timeline Sequencer Blocks */}
              <div className="row-span-3 rounded-lg bg-black/40 border border-white/5 p-1.5 flex flex-col justify-between">
                <div className="flex justify-between text-[8px] font-mono text-gray-500">
                  <span>TIMELINE (02m 45s)</span>
                  <span className="text-blue-400">FPS: 23.976</span>
                </div>

                {/* Simulated Timeline tracks */}
                <div className="space-y-1">
                  <div className="grid grid-cols-12 gap-1 h-3">
                    <div className="col-span-3 rounded bg-blue-600/40 border border-blue-500/30 text-[7px] font-mono flex items-center px-1 text-blue-200">Intro_Glow</div>
                    <div className="col-span-6 rounded bg-gold-600/30 border border-gold-500/30 text-[7px] font-mono flex items-center px-1 text-gold-200">Main_Sequence_Cuts</div>
                    <div className="col-span-3 rounded bg-purple-600/40 border border-purple-500/30 text-[7px] font-mono flex items-center px-1 text-purple-200">Motion_End</div>
                  </div>
                  <div className="grid grid-cols-12 gap-1 h-3">
                    <div className="col-span-4 rounded bg-emerald-600/30 border border-emerald-500/30 text-[7px] font-mono flex items-center px-1 text-emerald-200">Nasheed_Ambient</div>
                    <div className="col-span-5 rounded bg-emerald-600/30 border border-emerald-500/30 text-[7px] font-mono flex items-center px-1 text-emerald-200">VoiceOver_Stereo</div>
                    <div className="col-span-3 rounded bg-yellow-600/30 border border-yellow-500/30 text-[7px] font-mono flex items-center px-1 text-yellow-200">Sfx_Whoosh</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Floating Luxury Elements badge outside monitor */}
          <div className="absolute -bottom-6 -left-6 bg-luxury-slate/90 border border-gold-400/20 rounded-xl p-3.5 flex items-center gap-3 shadow-2xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-lg bg-gold-400/10 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Post-Production</p>
              <p className="text-xs font-semibold text-white">Elite Studio Workstation</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
