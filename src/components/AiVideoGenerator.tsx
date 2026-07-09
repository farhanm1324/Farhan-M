import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Video, Type as TypeIcon, Sliders, Play, Pause, RotateCcw, Cpu, Download, ArrowRight, Layers, Volume2, VolumeX, Flame, Moon, Compass, CheckCircle2 } from 'lucide-react';

interface AiVideoGeneratorProps {
  onNavigateToOrder: (presetPrompt: string, presetText: string, presetStyle: string) => void;
}

const VIDEO_PRESETS = [
  {
    id: "dubai",
    name: "Dubai Skyline (16:9)",
    url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    ratio: "16:9",
    tags: "Future, Gold, Skyline",
    music: "Cinematic Ambient Bass"
  },
  {
    id: "watch",
    name: "Luxury Watch Commercial (16:9)",
    url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    ratio: "16:9",
    tags: "Macro, Dark, Elegance",
    music: "Symphonic Luxury Sub-Bass"
  },
  {
    id: "nature",
    name: "Aerial Ocean REC Recitation (9:16)",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ratio: "9:16",
    tags: "Scenic, Peaceful, Nasheed",
    music: "Spiritual Reverb Nasheed Ambient"
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon Drive (9:16)",
    url: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=1200&q=80",
    ratio: "9:16",
    tags: "Neon, Fast, Kinetic",
    music: "Synthwave Low-Fi Cyber Hum"
  }
];

const STYLE_PRESETS = [
  {
    id: "viral",
    name: "🔥 Viral Retention Caption",
    font: "font-sans font-black tracking-tighter uppercase",
    color: "#eab308", // Yellow-500
    glow: "shadow-[0_0_15px_rgba(234,179,8,0.6)]",
    capsule: "bg-black/95 px-4 py-2 border-2 border-yellow-500 rounded-xl",
    shadow: "drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]",
    animation: "scale-pop",
    fontSize: 28,
    positionY: 75,
    emoji: "🚀"
  },
  {
    id: "islamic",
    name: "⚜️ Golden Islamic Nasheed",
    font: "font-serif italic tracking-wide",
    color: "#f59e0b", // Amber-500
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.4)]",
    capsule: "bg-black/80 px-6 py-2.5 border border-amber-500/30 rounded-full",
    shadow: "drop-shadow-[0_3px_5px_rgba(0,0,0,0.8)]",
    animation: "fade-reveal",
    fontSize: 22,
    positionY: 80,
    emoji: "🕌"
  },
  {
    id: "luxury",
    name: "🕶️ Elite Luxury Cinematic",
    font: "font-sans tracking-[0.25em] uppercase font-light",
    color: "#ffffff",
    glow: "",
    capsule: "border-l-4 border-gold-500 pl-4 py-1 bg-black/40",
    shadow: "drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]",
    animation: "slide-left",
    fontSize: 16,
    positionY: 85,
    emoji: ""
  },
  {
    id: "hud",
    name: "👾 Cyberpunk HUD Overlay",
    font: "font-mono tracking-widest text-emerald-400 font-bold",
    color: "#34d399", // Emerald-400
    glow: "shadow-[0_0_10px_rgba(52,211,153,0.5)]",
    capsule: "bg-black/90 p-3 border border-emerald-500/20 rounded-md font-mono text-[10px]",
    shadow: "",
    animation: "glitch",
    fontSize: 14,
    positionY: 15,
    emoji: "⚡"
  }
];

export default function AiVideoGenerator({ onNavigateToOrder }: AiVideoGeneratorProps) {
  // Video Generator Settings
  const [prompt, setPrompt] = useState('Cinematic luxury sports car cruising through dark mountain pass at dusk, neon highlights, high dynamic range');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [selectedPreset, setSelectedPreset] = useState('watch');
  const [backdropUrl, setBackdropUrl] = useState(VIDEO_PRESETS[1].url);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSource, setGenerationSource] = useState('Curated');
  const [genLogs, setGenLogs] = useState<string[]>([]);
  const [renderProgress, setRenderProgress] = useState(0);

  // Text Overlay Settings
  const [textValue, setTextValue] = useState('BESPOKE RETENTION ELEVATING THE BRAND VALUE');
  const [activeStyle, setActiveStyle] = useState('viral');
  const [fontFamily, setFontFamily] = useState('font-sans font-black uppercase tracking-tighter');
  const [textColor, setTextColor] = useState('#eab308');
  const [fontSize, setFontSize] = useState(28);
  const [positionY, setPositionY] = useState(75);
  const [positionX, setPositionX] = useState(50);
  const [tracking, setTracking] = useState(0); // letter spacing offset
  const [hasGlow, setHasGlow] = useState(true);
  const [hasCapsule, setHasCapsule] = useState(true);
  const [selectedEmoji, setSelectedEmoji] = useState('🚀');

  // Interactive controls
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(1.2);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Timeline simulate ticks
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 5.0) {
            // Simulated sound pulse on loop restart
            if (soundEnabled) playSimulatedClick();
            return 0;
          }
          const next = Number((prev + 0.1).toFixed(1));
          return next;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, soundEnabled]);

  // Apply style preset helper
  const applyStylePreset = (presetId: string) => {
    const style = STYLE_PRESETS.find(s => s.id === presetId);
    if (!style) return;
    setActiveStyle(presetId);
    setFontFamily(style.font);
    setTextColor(style.color);
    setFontSize(style.fontSize);
    setPositionY(style.positionY);
    setHasGlow(style.glow !== "");
    setHasCapsule(style.capsule !== "");
    setSelectedEmoji(style.emoji);
    if (style.id === 'luxury') setTracking(4);
    else if (style.id === 'hud') setTracking(2);
    else setTracking(0);
    
    if (soundEnabled) playSimulatedClick();
  };

  const playSimulatedClick = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(activeStyle === 'hud' ? 1200 : 180, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
      // Ignored if browser blocks context
    }
  };

  const handlePromptGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setRenderProgress(5);
    setGenLogs(["CONNECTING_VEO_RENDER_STAGE", "INITIALIZING GENERATION CODES..."]);
    
    // Simulate compilation steps
    const steps = [
      { log: "VEO CORE PIPELINE ATTACHED (veo-3.1-lite-generate-preview)", delay: 800, progress: 15 },
      { log: "ANALYZING CHROMATIC PROMPT DYNAMICS...", delay: 1600, progress: 35 },
      { log: "ESTABLISHING NOISE SEEDING & STRETCH RATIOS...", delay: 2400, progress: 60 },
      { log: "INTERPOLATING HIGH-RETENTION VECTOR WEIGHTS...", delay: 3200, progress: 85 },
      { log: "FINALIZING CONTRAST LUT GRADIENT PIPELINE...", delay: 4000, progress: 100 }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setGenLogs(prev => [...prev, step.log]);
        setRenderProgress(step.progress);
      }, step.delay);
    });

    try {
      const response = await fetch('/api/generate-backdrop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, aspectRatio })
      });
      const data = await response.json();
      
      setTimeout(() => {
        setBackdropUrl(data.imageUrl);
        setGenerationSource(data.source === 'gemini_genai' ? 'Gemini AI-Core' : 'Curated Template');
        setGenLogs(prev => [...prev, `RENDER SUCCESSFUL: Master Frame Loaded (${data.source}).`]);
        setIsGenerating(false);
      }, 4300);
    } catch (err) {
      setTimeout(() => {
        setGenLogs(prev => [...prev, "CONNECTION TIMEOUT. STABILIZING WITH LUXURY MASTER BUFFER."]);
        setIsGenerating(false);
      }, 4300);
    }
  };

  const handleExportSimulate = () => {
    setExporting(true);
    setShowExportModal(true);
    
    setTimeout(() => {
      setExporting(false);
    }, 3000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-luxury-dark border-t border-white/5 relative text-left select-none">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Module Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/20 text-gold-400 text-xs font-mono uppercase tracking-widest font-semibold">
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            <span>Interactive AI Post-Production Playground</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase leading-none">
            Realistic AI Video <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-300">Text Generator</span>
          </h1>
          <p className="max-w-2xl text-xs sm:text-sm text-gray-500 font-sans font-light leading-relaxed">
            Unleash professional high-retention titles, dynamic social subtitles, or elegant Arabic Calligraphy overlays. Instantly pair Gemini-crafted realistic backgrounds with custom cinematic text variables.
          </p>
        </div>

        {/* Workspace Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: GENERATION PANEL (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Step 1: Backdrop Prompt */}
            <div className="p-5 sm:p-6 rounded-2xl bg-luxury-slate/30 border border-white/5 space-y-4 relative overflow-hidden">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  01. Prompt Backdrop Generation
                </span>
                <span className="text-[9px] font-mono text-gold-400 bg-gold-500/5 px-2 py-0.5 rounded border border-gold-500/10">VEO LITE v3.1</span>
              </div>

              <form onSubmit={handlePromptGenerate} className="space-y-3.5">
                <textarea
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="Describe your hyper-realistic cinematic masterpiece scene..."
                  rows={3}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans leading-relaxed resize-none"
                />

                <div className="flex justify-between gap-4 items-center">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAspectRatio('16:9')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono transition-all ${
                        aspectRatio === '16:9' ? 'bg-gold-500 text-black font-bold' : 'bg-white/5 text-gray-400 hover:text-white'
                      }`}
                    >
                      16:9 LANDSCAPE
                    </button>
                    <button
                      type="button"
                      onClick={() => setAspectRatio('9:16')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono transition-all ${
                        aspectRatio === '9:16' ? 'bg-gold-500 text-black font-bold' : 'bg-white/5 text-gray-400 hover:text-white'
                      }`}
                    >
                      9:16 VERTICAL
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs uppercase tracking-wide hover:from-gold-500 hover:to-amber-300 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                  >
                    {isGenerating ? 'Compiling...' : 'Generate AI frame'}
                  </button>
                </div>
              </form>

              {/* Progress and Logs display */}
              {isGenerating && (
                <div className="space-y-2 pt-3 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-gray-400 animate-pulse">Rendering Video Frame...</span>
                    <span className="text-gold-400 font-bold">{renderProgress}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gold-400 transition-all duration-300" style={{ width: `${renderProgress}%` }} />
                  </div>
                  <div className="bg-black/60 rounded-lg p-2.5 h-16 overflow-y-auto font-mono text-[8px] text-emerald-400 space-y-1">
                    {genLogs.map((log, idx) => (
                      <div key={idx} className="flex gap-1">
                        <span className="text-gray-600">[{idx+1}]</span>
                        <span>{log}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Step 2: Text Variables Input */}
            <div className="p-5 sm:p-6 rounded-2xl bg-luxury-slate/30 border border-white/5 space-y-4">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                02. Customize Caption & Callout
              </span>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono text-gray-400 uppercase">Interactive Screen Text</label>
                  <input
                    type="text"
                    value={textValue}
                    onChange={e => setTextValue(e.target.value)}
                    placeholder="Enter burned-in text captions..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                  />
                </div>

                {/* Subtitle presets choice */}
                <div className="space-y-2">
                  <label className="text-[9px] font-mono text-gray-400 uppercase">Select Subtitle Style Blueprint</label>
                  <div className="grid grid-cols-2 gap-2">
                    {STYLE_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => applyStylePreset(p.id)}
                        className={`p-2 rounded-xl text-left border transition-all ${
                          activeStyle === p.id 
                            ? 'border-gold-400 bg-gold-500/10 text-white' 
                            : 'border-white/5 bg-black/40 text-gray-400 hover:border-white/10'
                        }`}
                      >
                        <p className="text-[10px] font-bold truncate">{p.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Precise Sliders & Typography */}
            <div className="p-5 sm:p-6 rounded-2xl bg-luxury-slate/30 border border-white/5 space-y-4">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                03. Typography Customizers
              </span>

              <div className="space-y-3.5 text-xs">
                {/* Font choice dropdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Font Family</span>
                    <select
                      value={fontFamily}
                      onChange={e => setFontFamily(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-1.5 text-[10px] text-gray-300 focus:outline-none"
                    >
                      <option value="font-sans font-black uppercase tracking-tighter">Space Sans (Heavy)</option>
                      <option value="font-serif italic tracking-wide">Elegant Serif (Calligraphy)</option>
                      <option value="font-mono tracking-widest text-[10px]">JetBrains Mono (HUD)</option>
                      <option value="font-sans font-light tracking-[0.25em] uppercase">Cinematic Minimalist</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Text Color</span>
                    <div className="flex gap-1.5">
                      {['#eab308', '#ffffff', '#f59e0b', '#34d399', '#f43f5e', '#a855f7'].map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setTextColor(c)}
                          style={{ backgroundColor: c }}
                          className={`w-5 h-5 rounded-full border transition-transform ${textColor === c ? 'scale-125 border-white' : 'border-transparent'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Range sliders */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400">
                      <span>FONT SIZE</span>
                      <span>{fontSize}px</span>
                    </div>
                    <input
                      type="range" min={10} max={60} value={fontSize} onChange={e => setFontSize(Number(e.target.value))}
                      className="w-full accent-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400">
                      <span>VERTICAL POSITION (Y%)</span>
                      <span>{positionY}%</span>
                    </div>
                    <input
                      type="range" min={5} max={95} value={positionY} onChange={e => setPositionY(Number(e.target.value))}
                      className="w-full accent-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400">
                      <span>HORIZONTAL POSITION (X%)</span>
                      <span>{positionX}%</span>
                    </div>
                    <input
                      type="range" min={5} max={95} value={positionX} onChange={e => setPositionX(Number(e.target.value))}
                      className="w-full accent-gold-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-gray-400">
                      <span>LETTER SPACING</span>
                      <span>{tracking}px</span>
                    </div>
                    <input
                      type="range" min={-2} max={12} value={tracking} onChange={e => setTracking(Number(e.target.value))}
                      className="w-full accent-gold-500"
                    />
                  </div>
                </div>

                {/* Boolean Toggles */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox" checked={hasGlow} onChange={e => setHasGlow(e.target.checked)}
                      className="accent-gold-500"
                    />
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Text Glow</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox" checked={hasCapsule} onChange={e => setHasCapsule(e.target.checked)}
                      className="accent-gold-500"
                    />
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Capsule box</span>
                  </label>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: REALTIME MONITOR (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Program Monitor Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-black border border-white/10 shadow-2xl relative flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 via-amber-300 to-purple-600" />
              
              {/* Header metadata */}
              <div className="flex justify-between items-center mb-3 text-[10px] text-gray-500 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  PROGRAM MONITOR (ACTIVE TIMELINE)
                </span>
                <span>00:0{Math.floor(currentTime)}:0{(currentTime % 1).toFixed(1).slice(2)}</span>
              </div>

              {/* Player Stage frame */}
              <div className={`relative bg-luxury-slate/20 rounded-xl overflow-hidden flex items-center justify-center border border-white/5 select-none transition-all duration-500 ${
                aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[500px] mx-auto w-72' : 'aspect-video w-full'
              }`}>
                {/* Background rendering frame */}
                <img
                  src={backdropUrl}
                  alt="Generative Backdrop"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />

                {/* Subtitle Text Overlay */}
                <div 
                  className="absolute transition-all duration-200 pointer-events-none"
                  style={{
                    top: `${positionY}%`,
                    left: `${positionX}%`,
                    transform: 'translate(-50%, -50%)',
                    letterSpacing: `${tracking}px`,
                    width: '90%',
                    display: 'flex',
                    justifyContent: 'center'
                  }}
                >
                  <AnimatePresence mode="popLayout">
                    {textValue && (
                      <motion.div
                        key={`${activeStyle}-${textValue}`}
                        initial={
                          activeStyle === 'viral' ? { scale: 0.8, opacity: 0 } :
                          activeStyle === 'hud' ? { opacity: 0, x: -10 } : { opacity: 0, y: 5 }
                        }
                        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className={`${hasCapsule ? (
                          activeStyle === 'viral' ? 'bg-black/95 px-4 py-2 border-2 border-yellow-500 rounded-xl' :
                          activeStyle === 'islamic' ? 'bg-black/80 px-6 py-2.5 border border-amber-500/30 rounded-full' :
                          activeStyle === 'hud' ? 'bg-black/90 p-3 border border-emerald-500/20 rounded-md font-mono' :
                          'bg-black/40 border-l-4 border-gold-500 pl-4 py-1'
                        ) : ''} text-center`}
                      >
                        <p 
                          className={`${fontFamily} leading-tight drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)]`}
                          style={{ 
                            color: textColor,
                            fontSize: `${fontSize}px`,
                            textShadow: hasGlow ? `0 0 15px ${textColor}80` : 'none'
                          }}
                        >
                          {selectedEmoji && <span className="mr-2 inline-block select-none">{selectedEmoji}</span>}
                          {textValue}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Cyber HUD Metadata Overlays */}
                {activeStyle === 'hud' && (
                  <>
                    <div className="absolute top-4 left-4 font-mono text-[8px] text-emerald-400 space-y-0.5">
                      <p>REC [ACTIVE]</p>
                      <p>FREQ: 432.18HZ</p>
                      <p>LUT: MATRIX_AMB_01</p>
                    </div>
                    <div className="absolute bottom-4 right-4 font-mono text-[8px] text-emerald-400">
                      <p>EXP: LEVEL_MAX</p>
                    </div>
                  </>
                )}

                {/* Aspect ratio frame markings */}
                <div className="absolute inset-2 border border-dashed border-white/5 pointer-events-none rounded" />
              </div>

              {/* Player Timeline Seek & Controls */}
              <div className="mt-4 space-y-3 pt-4 border-t border-white/5">
                <div className="flex gap-4 items-center">
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-gold-400 hover:bg-white/10 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4.5 h-4.5" /> : <Play className="w-4.5 h-4.5 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setCurrentTime(0); if (soundEnabled) playSimulatedClick(); }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-gold-400 hover:bg-white/10 transition-colors"
                    title="Reset Timeline"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  {/* Sound Effect Toggle */}
                  <button
                    type="button"
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                      soundEnabled 
                        ? 'bg-gold-500/10 border-gold-400 text-gold-400' 
                        : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'
                    }`}
                    title="Audio Clicks"
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>

                  {/* Timeline progress slider */}
                  <div className="flex-1 space-y-1.5">
                    <div className="h-1 bg-white/10 rounded-full relative overflow-hidden">
                      <div className="h-full bg-gold-400 rounded-full" style={{ width: `${(currentTime / 5) * 100}%` }} />
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-gray-600">
                      <span>0.0s</span>
                      <span>Timeline Duration loop: 5.0s</span>
                      <span>5.0s</span>
                    </div>
                  </div>
                </div>

                {/* Subtitle preset metadata row */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5 justify-between items-center text-[10px] font-mono text-gray-500">
                  <p>Backdrop engine: <span className="text-gray-300 font-bold">{generationSource}</span></p>
                  <p>Music track: <span className="text-gold-400">Cinematic Sub-bass Hum</span></p>
                </div>
              </div>
            </div>

            {/* Curated cinemagraph selector (Quick swap) */}
            <div className="p-5 rounded-2xl bg-luxury-slate/20 border border-white/5 space-y-3">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-gold-400" />
                Quick Selection: Realistic Stock Presets
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VIDEO_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(p.id);
                      setBackdropUrl(p.url);
                      setAspectRatio(p.ratio as any);
                      setGenerationSource('Curated Asset');
                    }}
                    className={`p-2 rounded-xl text-left border transition-all ${
                      selectedPreset === p.id 
                        ? 'border-gold-400 bg-gold-500/5' 
                        : 'border-white/5 hover:border-white/10 bg-black/40'
                    }`}
                  >
                    <p className="text-[10px] font-bold text-white truncate">{p.name}</p>
                    <p className="text-[8px] font-mono text-gray-500 truncate mt-0.5">{p.tags}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA action panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleExportSimulate}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-gold-400" />
                <span>Export render metadata</span>
              </button>

              <button
                onClick={() => onNavigateToOrder(prompt, textValue, STYLE_PRESETS.find(s=>s.id === activeStyle)?.name || "")}
                className="p-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-gold-500/10 hover:scale-102"
              >
                <span>Bespoke order this edit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* RENDER EXPORT MODAL SIMULATOR */}
      <AnimatePresence>
        {showExportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-luxury-dark border border-white/10 rounded-2xl p-6 space-y-6 text-left shadow-2xl relative"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 to-amber-300" />
              
              <div className="space-y-2">
                <h3 className="text-lg font-display font-bold text-white uppercase tracking-tight flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-gold-400 animate-spin" />
                  MF Rendering Engine V4.0
                </h3>
                <p className="text-xs text-gray-500 font-sans">Compiling high-fidelity post-production assets with burned-in subtitle layer.</p>
              </div>

              {exporting ? (
                <div className="space-y-4">
                  <div className="bg-black/60 rounded-xl p-4 font-mono text-[9px] text-emerald-400 space-y-1.5 h-36 overflow-y-auto">
                    <p>[RENDER] INITIALIZING PRORESS HQ EXPORT CODECS...</p>
                    <p>[RENDER] CHROMINANCE SAMPLING: 4:2:2 DUAL LAYER</p>
                    <p>[RENDER] SUBTITLE BURN-IN STAGE: ACTIVE ({textValue})</p>
                    <p>[RENDER] DRAWING FONTS: RESOLVING VECTORS AT {fontSize}PX...</p>
                    <p>[RENDER] SOUNDWAVE COMPRESSION: MIXING MASTER AUDIO BUS...</p>
                    <p>[RENDER] BITRATE: 120MBPS STEADY</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Exporting master.mp4...</span>
                      <span>Processing...</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gold-400 animate-[pulse_1.5s_infinite] w-[75%]" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gold-500/5 border border-gold-400/15 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-white uppercase">Render complete!</p>
                      <p className="text-gray-400 leading-relaxed font-sans">We've saved your custom text layout coordinates, font variables, and background references. Our video editors will use this precise styling map for your commercial order!</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-gray-500 bg-black/40 rounded-xl p-3 border border-white/5">
                    <div>
                      <p>FONT SIZE: {fontSize}px</p>
                      <p>Y-POSITION: {positionY}%</p>
                    </div>
                    <div>
                      <p>COLOR HEX: {textColor}</p>
                      <p>RATIO: {aspectRatio}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setShowExportModal(false)}
                      className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs text-center border border-white/10 cursor-pointer"
                    >
                      Close Playground
                    </button>
                    <button
                      onClick={() => {
                        setShowExportModal(false);
                        onNavigateToOrder(prompt, textValue, STYLE_PRESETS.find(s=>s.id === activeStyle)?.name || "");
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-bold text-xs text-center cursor-pointer shadow-lg shadow-gold-500/10"
                    >
                      Book this edit now
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
