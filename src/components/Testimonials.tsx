import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, Globe } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_LIST.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_LIST.length);
  };

  const current = TESTIMONIALS_LIST[currentIndex];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black/60 relative overflow-hidden border-t border-white/5">
      
      {/* Background visual details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10 text-center space-y-10">
        
        {/* Header */}
        <div className="space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Endorsed by Global Creators
          </h2>
          <div className="w-12 h-0.5 bg-gold-500/50 mx-auto" />
        </div>

        {/* Testimonial slider frame */}
        <div className="relative min-h-[280px] sm:min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-6 sm:p-10 rounded-2xl border border-white/5 max-w-2xl w-full space-y-6 relative text-left shadow-2xl"
            >
              <Quote className="absolute top-4 right-6 w-12 h-12 text-white/5 pointer-events-none" />

              {/* Star rating */}
              <div className="flex gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                  </motion.span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base text-gray-200 font-sans font-light leading-relaxed italic">
                "{current.text}"
              </p>

              {/* Client meta detail */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={current.avatarUrl}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-gold-400/20"
                  />
                  <div>
                    <h4 className="text-xs font-semibold text-white">{current.name}</h4>
                    <p className="text-[10px] text-gray-500 font-mono flex items-center gap-1 mt-0.5">
                      <span>{current.companyLogo}</span>
                      <span>{current.company}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 text-[9px] font-mono text-gray-400 border border-white/5">
                    <Globe className="w-3 h-3 text-gold-400" />
                    {current.country}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual controls */}
        <div className="flex justify-center items-center gap-6 pt-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500/10 border border-white/5 hover:border-gold-400/20 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots indicating slide status */}
          <div className="flex gap-2">
            {TESTIMONIALS_LIST.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/15'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500/10 border border-white/5 hover:border-gold-400/20 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
