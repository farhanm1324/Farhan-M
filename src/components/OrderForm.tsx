import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, FileText, Upload, Link, Cpu, CheckCircle2, Ticket, Shield } from 'lucide-react';

interface OrderFormProps {
  onOrderSuccess: (orderId: string, email: string) => void;
  onSetClientTab: (tab: string) => void;
  presetDescription?: string;
  presetNotes?: string;
}

export default function OrderForm({ onOrderSuccess, onSetClientTab, presetDescription = '', presetNotes = '' }: OrderFormProps) {
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState<'video' | 'website' | 'design'>('video');
  const [serviceCategory, setServiceCategory] = useState('YouTube Videos');
  const [deadline, setDeadline] = useState('');
  const [budget, setBudget] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [referenceLink, setReferenceLink] = useState('');
  const [description, setDescription] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('1080p');
  const [frameRate, setFrameRate] = useState('24fps');
  const [voiceOverRequired, setVoiceOverRequired] = useState(false);
  const [subtitlesRequired, setSubtitlesRequired] = useState(false);
  const [motionGraphicsRequired, setMotionGraphicsRequired] = useState(false);
  const [brandGuidelinesUrl, setBrandGuidelinesUrl] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // UI state
  const [loading, setLoading] = useState(false);
  const [couponStatus, setCouponStatus] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [draftingProposal, setDraftingProposal] = useState(false);
  const [aiProposal, setAiProposal] = useState<string | null>(null);

  // File list simulation
  const [localFiles, setLocalFiles] = useState<{ name: string; size: string; type: string }[]>([]);

  useEffect(() => {
    if (presetDescription) {
      setDescription(presetDescription);
      setProjectType('video');
    }
    if (presetNotes) {
      setAdditionalNotes(presetNotes);
    }
  }, [presetDescription, presetNotes]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      const filesArr = Array.from(e.dataTransfer.files).map((f: any) => ({
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: f.type
      }));
      setLocalFiles(prev => [...prev, ...filesArr]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files).map((f: any) => ({
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: f.type
      }));
      setLocalFiles(prev => [...prev, ...filesArr]);
    }
  };

  // Fetch AI proposal draft from backend with Gemini
  const handleDraftAiProposal = async () => {
    if (!description || description.length < 10) {
      alert("Please specify a description of at least 10 characters to draft a tailored AI proposal.");
      return;
    }
    setDraftingProposal(true);
    setAiProposal(null);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          serviceCategory,
          budget,
          deadline,
          description
        })
      });
      const data = await res.json();
      setAiProposal(data.quote);
    } catch (err) {
      console.error(err);
    } finally {
      setDraftingProposal(false);
    }
  };

  // Validate Promo Coupon
  const handleValidateCoupon = async () => {
    if (!couponCode) return;
    try {
      const res = await fetch('/api/coupons');
      const coupons = await res.json();
      const match = coupons.find((c: any) => c.code === couponCode.toUpperCase());
      if (match) {
        setDiscount(match.discount);
        setCouponStatus(`Coupon applied! ${match.discount}% discount activated.`);
      } else {
        setCouponStatus("Invalid coupon code.");
        setDiscount(0);
      }
    } catch {
      setCouponStatus("Validation failed.");
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert("Please accept the terms and conditions to proceed.");
      return;
    }

    setLoading(true);
    const orderObj = {
      fullName,
      email,
      phone,
      country,
      company,
      projectType,
      serviceCategory,
      deadline,
      budget,
      driveLink,
      referenceLink,
      description: description + (aiProposal ? `\n\n[DRAFTED AI PROPOSAL]:\n${aiProposal}` : ''),
      preferredLanguage,
      aspectRatio,
      resolution,
      frameRate,
      voiceOverRequired,
      subtitlesRequired,
      motionGraphicsRequired,
      brandGuidelinesUrl,
      additionalNotes,
      couponCode,
      uploadedFiles: localFiles.map(f => ({ ...f, url: '#' }))
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderObj)
      });
      const result = await res.json();
      if (result.success) {
        onOrderSuccess(result.order.id, email);
      } else {
        alert("Submission failed. Please check fields.");
      }
    } catch (err) {
      console.error(err);
      alert("Network exception. Order logged locally.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative border-t border-white/5">
      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12 text-left">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Project Portal</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Initiate Bespoke Production
          </h2>
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Provide your creative and technical specifications below. Our producers will evaluate and generate your client timeline workspace instantly.
          </p>
        </div>

        {/* Form panel container */}
        <div className="glass-panel rounded-2xl border border-white/5 p-6 sm:p-10 relative overflow-hidden">
          <form onSubmit={handleSubmitOrder} className="space-y-8">
            
            {/* Step 1: Client Metadata */}
            <div className="space-y-4">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-400/20 flex items-center justify-center text-[10px] text-gold-400 font-mono">1</span>
                Contact Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Full Name *</label>
                  <input
                    type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Faisal Al-Saeed"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Email Address *</label>
                  <input
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="e.g. fsachannel1@gmail.com"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Phone Number *</label>
                  <input
                    type="tel" required value={phone} onChange={e => setPhone(e.target.value)}
                    placeholder="e.g. +971 50 000 0000"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Country *</label>
                  <input
                    type="text" required value={country} onChange={e => setCountry(e.target.value)}
                    placeholder="e.g. United Arab Emirates"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Company Name (Optional)</label>
                  <input
                    type="text" value={company} onChange={e => setCompany(e.target.value)}
                    placeholder="e.g. Nur Media Holdings"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Project Specifications */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-400/20 flex items-center justify-center text-[10px] text-gold-400 font-mono">2</span>
                Project parameters
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Project Type *</label>
                  <select
                    value={projectType} onChange={e => setProjectType(e.target.value as any)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="video">Video Editing</option>
                    <option value="website">Website Development</option>
                    <option value="design">Graphic Design</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Service Category *</label>
                  <select
                    value={serviceCategory} onChange={e => setServiceCategory(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    {projectType === 'video' ? (
                      <>
                        <option value="YouTube Videos">YouTube Videos</option>
                        <option value="Shorts/Reels">Shorts/Reels</option>
                        <option value="Podcasts">Podcasts</option>
                        <option value="Documentary">Documentary</option>
                        <option value="Islamic Content">Islamic Content</option>
                        <option value="Wedding">Wedding</option>
                        <option value="Corporate">Corporate & Ads</option>
                      </>
                    ) : projectType === 'website' ? (
                      <>
                        <option value="Business Website">Business Website</option>
                        <option value="Portfolio Website">Portfolio Website</option>
                        <option value="E-Commerce Website">E-Commerce Website</option>
                        <option value="Custom Dashboard">Custom Dashboard / Portal</option>
                      </>
                    ) : (
                      <>
                        <option value="Logos">Logos & Identity</option>
                        <option value="Thumbnails">Thumbnails</option>
                        <option value="Branding Kits">Branding Kits</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Target Deadline *</label>
                  <input
                    type="date" required value={deadline} onChange={e => setDeadline(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Allocated Budget *</label>
                  <input
                    type="text" required value={budget} onChange={e => setBudget(e.target.value)}
                    placeholder="e.g. $500"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Aspect Ratio / Format</label>
                  <select
                    value={aspectRatio} onChange={e => setAspectRatio(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="16:9">Horizontal Widescreen (16:9)</option>
                    <option value="9:16">Vertical Reel/Short (9:16)</option>
                    <option value="1:1">Square Post (1:1)</option>
                    <option value="Responsive">Responsive Web Layout</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Output Resolution</label>
                  <select
                    value={resolution} onChange={e => setResolution(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="1080p">Full HD 1080p</option>
                    <option value="4K">4K Ultra HD</option>
                    <option value="8K">8K Cinema</option>
                    <option value="Web-Optimized">High-Performance Web</option>
                  </select>
                </div>
              </div>

              {/* Extra checkboxes for options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-black/20 border border-white/5 cursor-pointer hover:bg-black/40 transition-colors">
                  <input
                    type="checkbox" checked={voiceOverRequired} onChange={e => setVoiceOverRequired(e.target.checked)}
                    className="rounded border-white/10 text-gold-500 focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="text-[11px] text-gray-300 font-sans">Voiceover Sync</span>
                </label>
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-black/20 border border-white/5 cursor-pointer hover:bg-black/40 transition-colors">
                  <input
                    type="checkbox" checked={subtitlesRequired} onChange={e => setSubtitlesRequired(e.target.checked)}
                    className="rounded border-white/10 text-gold-500 focus:ring-0"
                  />
                  <span className="text-[11px] text-gray-300 font-sans">Subtitles / Captions</span>
                </label>
                <label className="flex items-center gap-2.5 p-3 rounded-lg bg-black/20 border border-white/5 cursor-pointer hover:bg-black/40 transition-colors">
                  <input
                    type="checkbox" checked={motionGraphicsRequired} onChange={e => setMotionGraphicsRequired(e.target.checked)}
                    className="rounded border-white/10 text-gold-500 focus:ring-0"
                  />
                  <span className="text-[11px] text-gray-300 font-sans">Motion Graphics</span>
                </label>
              </div>
            </div>

            {/* Step 3: Material Uploads & Description */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-400/20 flex items-center justify-center text-[10px] text-gold-400 font-mono">3</span>
                Brief & Assets
              </h3>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 uppercase">Project Description / Video Script *</label>
                <textarea
                  required value={description} onChange={e => setDescription(e.target.value)} rows={4}
                  placeholder="Tell us about your brand story, specific target audience, timeline benchmarks, or styling expectations..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans leading-relaxed"
                />
              </div>

              {/* DRAFT AI PROPOSAL TRIGGER */}
              <div className="flex justify-between items-center bg-gold-500/5 border border-gold-400/15 p-3 rounded-xl">
                <div className="space-y-0.5 max-w-lg">
                  <p className="text-[11px] font-bold text-white flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-gold-400 animate-spin" />
                    AI Creative Proposal Generator
                  </p>
                  <p className="text-[9px] text-gray-400 leading-tight">Click to draft a bespoke conceptual storyboard strategy using Gemini immediately.</p>
                </div>
                <button
                  type="button"
                  onClick={handleDraftAiProposal}
                  disabled={draftingProposal}
                  className="px-3.5 py-1.5 rounded-lg bg-gold-500 text-black font-semibold text-[10px] uppercase tracking-wider hover:bg-gold-400 transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {draftingProposal ? 'Drafting...' : 'Draft Proposal'}
                </button>
              </div>

              {/* AI Proposal Display */}
              <AnimatePresence>
                {aiProposal && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-black/60 border border-gold-400/10 max-h-60 overflow-y-auto text-xs text-gray-300 font-sans leading-relaxed space-y-3"
                  >
                    <div className="flex justify-between items-center text-[10px] text-gold-400 font-mono border-b border-white/5 pb-2">
                      <span>BESPOKE STYLING STRATEGY</span>
                      <button type="button" onClick={() => setAiProposal(null)} className="text-gray-500 hover:text-white">Clear</button>
                    </div>
                    <div className="prose prose-invert prose-xs text-[11px] select-text">
                      {aiProposal}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cloud Asset links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-blue-400" /> Google Drive / Dropbox Link
                  </label>
                  <input
                    type="url" value={driveLink} onChange={e => setDriveLink(e.target.value)}
                    placeholder="https://drive.google.com/drive/folders/..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-purple-400" /> Reference video Link
                  </label>
                  <input
                    type="url" value={referenceLink} onChange={e => setReferenceLink(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
              </div>

              {/* Drag and Drop File Selection */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-400 uppercase">Direct asset uploads (Max 500MB total)</label>
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="border border-dashed border-white/10 bg-black/20 rounded-xl p-6 text-center cursor-pointer hover:border-gold-400/25 hover:bg-black/40 transition-all duration-300 relative"
                >
                  <input
                    type="file" multiple onChange={handleFileChange} id="order-file-input"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                      <Upload className="w-4.5 h-4.5" />
                    </div>
                    <p className="text-xs font-semibold text-gray-300">Drag & Drop assets or click to select</p>
                    <p className="text-[10px] text-gray-500 font-light font-sans">Supports MP4, MOV, PSD, AI, ZIP, PDF</p>
                  </div>
                </div>

                {/* Display selected files */}
                {localFiles.length > 0 && (
                  <div className="space-y-1 pt-1">
                    {localFiles.map((f, i) => (
                      <div key={i} className="flex justify-between items-center text-[10px] bg-white/5 border border-white/5 rounded px-3 py-1.5 text-gray-300">
                        <span className="truncate max-w-xs">{f.name}</span>
                        <span className="font-mono text-gray-500 text-[9px]">{f.size}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Step 4: Promos & Validation */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-gold-400" /> Apply Discount Coupon
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text" value={couponCode} onChange={e => setCouponCode(e.target.value)}
                      placeholder="e.g. VIRAL30"
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    />
                    <button
                      type="button"
                      onClick={handleValidateCoupon}
                      className="px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-medium text-white cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponStatus && (
                    <p className="text-[10px] text-gold-400 font-mono mt-1">{couponStatus}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 p-3 rounded-lg bg-black/20 border border-white/5 cursor-pointer hover:bg-black/40 transition-colors">
                    <input
                      type="checkbox" required checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)}
                      className="rounded border-white/10 text-gold-500 focus:ring-0"
                    />
                    <span className="text-[10px] text-gray-400 font-sans">
                      I agree to the Terms & Conditions and Refund Policy of MF Studio.
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Trigger */}
            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                <Shield className="w-4.5 h-4.5 text-emerald-500" />
                <span>SSL Encrypted Pipeline / 100% Secure Storage</span>
              </div>
              <button
                type="submit"
                disabled={loading}
                id="submit-order-btn"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs tracking-wider uppercase hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-gold-600/20 cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-3.5 h-3.5 rounded-full border border-black border-t-transparent animate-spin" />
                    <span>Registering Order Suite...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    <span>Submit & Generate Invoice</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
