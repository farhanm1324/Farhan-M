import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, HelpCircle, Sparkles, Calculator, Hourglass, DollarSign, Cpu } from 'lucide-react';
import { PRICING_PLANS } from '../data';

interface PricingProps {
  onNavigate: (section: string) => void;
  onSetClientTab?: (tab: string) => void;
}

export default function Pricing({ onNavigate }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<'project' | 'retainer'>('project');
  
  // State for AI Price Estimator & Cost Calculator
  const [calcType, setCalcType] = useState<'video' | 'website' | 'design'>('video');
  const [calcLength, setCalcLength] = useState<'short' | 'medium' | 'long'>('medium');
  const [calcComplexity, setCalcComplexity] = useState<'low' | 'medium' | 'high'>('medium');
  const [aiEstimate, setAiEstimate] = useState<any | null>(null);
  const [loadingEstimate, setLoadingEstimate] = useState(false);

  const handleFetchAiEstimate = async () => {
    setLoadingEstimate(true);
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType: calcType,
          videoLength: calcLength,
          complexity: calcComplexity
        })
      });
      const data = await res.json();
      setAiEstimate(data);
    } catch (err) {
      console.error("Failed to estimate:", err);
    } finally {
      setLoadingEstimate(false);
    }
  };

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative border-t border-white/5">
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl w-full mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Pricing Guides</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Transparent Premium Pricing
          </h2>
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base leading-relaxed">
            Choose a bespoke bundle curated to scale your social footprint or build your digital storefront. No hidden charges.
          </p>

          {/* Toggle standard / retainer */}
          <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-1 mt-6">
            <button
              onClick={() => setBillingPeriod('project')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                billingPeriod === 'project' ? 'bg-gold-500 text-black font-semibold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Per Project
            </button>
            <button
              onClick={() => setBillingPeriod('retainer')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                billingPeriod === 'retainer' ? 'bg-gold-500 text-black font-semibold' : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Retainer
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan, index) => {
            const isPremium = plan.name === 'Premium';
            const displayPrice = billingPeriod === 'retainer' 
              ? plan.name === 'Basic' ? '$599/mo' : plan.name === 'Standard' ? '$1,199/mo' : plan.name === 'Premium' ? '$2,499/mo' : 'Custom Plan'
              : plan.price;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-2xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  isPremium 
                    ? 'border-gold-500 bg-luxury-slate/60 shadow-2xl scale-[1.02] shadow-gold-500/5' 
                    : 'border-white/5 bg-luxury-slate/20 hover:border-white/10'
                }`}
              >
                {isPremium && (
                  <div className="absolute top-0 right-0 bg-gold-500 text-black font-semibold text-[10px] uppercase px-3 py-1 font-mono tracking-widest rounded-bl-lg">
                    Best Seller
                  </div>
                )}

                {/* Top Section */}
                <div className="p-6 space-y-6">
                  <div className="space-y-2 text-left">
                    <span className="text-[10px] font-mono uppercase text-gray-500 tracking-wider">Plan Tier</span>
                    <h3 className="text-xl font-display font-bold text-white">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 pt-2">
                      <span className="text-3xl font-display font-bold text-white">{displayPrice}</span>
                      {plan.name !== 'Enterprise' && (
                        <span className="text-xs text-gray-500 font-mono">
                          {billingPeriod === 'project' ? '/project' : ''}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-3 font-sans text-left">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Delivery Time</span>
                      <span className="font-semibold text-white">{plan.deliveryTime}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Revisions Allowed</span>
                      <span className="font-semibold text-gold-400">{plan.revisions}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Project Length</span>
                      <span className="font-semibold text-white">{plan.videoLength}</span>
                    </div>
                  </div>

                  {/* Core Features Checklist */}
                  <div className="pt-4 border-t border-white/5 space-y-3">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-left text-xs text-gray-300">
                        <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span className="font-light">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Trigger */}
                <div className="p-6 bg-black/20 border-t border-white/5">
                  <button
                    onClick={() => onNavigate('order')}
                    className={`w-full py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-all duration-300 cursor-pointer ${
                      isPremium 
                        ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-black shadow-lg shadow-gold-500/10 hover:scale-[1.02]' 
                        : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-gold-400/30'
                    }`}
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* EXTRA PREMIUM FEATURE: AI Price Estimator & Smart Cost Calculator */}
        <div className="rounded-2xl border border-gold-400/15 bg-luxury-slate/40 p-6 sm:p-8 relative overflow-hidden text-left">
          {/* Subtle background circuit lights */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-4 right-4 text-gold-400/10 font-mono text-7xl select-none pointer-events-none">AI</div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">
                  <Cpu className="w-3.5 h-3.5 animate-spin" />
                  MF Studio Smart Core
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  AI Quote Estimator & Calculator
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-sans font-light">
                  Input your parameters and let our neural estimator forecast target delivery time, production hours, and pricing guidelines.
                </p>
              </div>

              {/* Selector blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Type */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Project Type</label>
                  <select
                    value={calcType}
                    onChange={(e) => setCalcType(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="video">Video Post-Production</option>
                    <option value="website">Web Engineering</option>
                    <option value="design">Graphic Brand Kits</option>
                  </select>
                </div>

                {/* Length/Scale */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Project Scale</label>
                  <select
                    value={calcLength}
                    onChange={(e) => setCalcLength(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="short">Small scale / Short content</option>
                    <option value="medium">Standard scale / Medium content</option>
                    <option value="long">High scale / Full length</option>
                  </select>
                </div>

                {/* Complexity */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Complexity</label>
                  <select
                    value={calcComplexity}
                    onChange={(e) => setCalcComplexity(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  >
                    <option value="low">Basic edits / Clean static site</option>
                    <option value="medium">Sound SFX / Dynamic features</option>
                    <option value="high">Complex VFX / Custom full-stack</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleFetchAiEstimate}
                disabled={loadingEstimate}
                className="px-5 py-2.5 rounded-lg bg-gold-500 text-black hover:bg-gold-400 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                {loadingEstimate ? (
                  <>
                    <div className="w-3.5 h-3.5 rounded-full border border-black border-t-transparent animate-spin" />
                    <span>Calculating Neural Metrics...</span>
                  </>
                ) : (
                  <>
                    <Calculator className="w-4 h-4" />
                    <span>Synthesize AI Cost Estimate</span>
                  </>
                )}
              </button>
            </div>

            {/* Display Result Panel */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {aiEstimate ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-5 rounded-xl bg-black/60 border border-gold-400/10 space-y-4"
                  >
                    <div className="flex justify-between items-center border-b border-white/5 pb-3">
                      <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Predicted Estimate
                      </span>
                      <span className="text-[9px] text-gray-500 font-mono">Secured v4.2</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-gray-500 font-mono uppercase">Predicted Price</span>
                        <div className="text-2xl font-display font-bold text-white flex items-center">
                          <DollarSign className="w-5 h-5 text-gold-400" />
                          {aiEstimate.estimatedCost ? `${aiEstimate.estimatedCost}` : 'Custom Quote'}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-gray-500 font-mono uppercase">Production Hours</span>
                        <div className="text-2xl font-display font-bold text-white flex items-center gap-1.5">
                          <Hourglass className="w-4.5 h-4.5 text-blue-400" />
                          {aiEstimate.hoursRequired || '24'}h
                        </div>
                      </div>
                    </div>

                    {/* Milestones list */}
                    {aiEstimate.milestones && (
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Estimated Milestone Roadmap</span>
                        <div className="space-y-1.5">
                          {aiEstimate.milestones.map((ms: any, i: number) => (
                            <div key={i} className="flex justify-between items-center text-[10px]">
                              <span className="text-gray-300 font-light flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-gold-400" />
                                {ms.phase}
                              </span>
                              <span className="text-gray-500 font-mono">{ms.days} days</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {aiEstimate.expertTip && (
                      <div className="p-2.5 rounded bg-gold-500/5 border border-gold-400/10 text-[10px] font-sans font-light italic text-gray-300 leading-relaxed">
                        "Expert Suggestion: {aiEstimate.expertTip}"
                      </div>
                    )}

                    <button
                      onClick={() => onNavigate('order')}
                      className="w-full py-2 bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white rounded font-medium border border-white/5 cursor-pointer text-center"
                    >
                      Apply This Estimate to Order Form
                    </button>
                  </motion.div>
                ) : (
                  <div className="p-8 rounded-xl bg-black/30 border border-white/5 text-center flex flex-col items-center justify-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500">
                      <Sparkles className="w-5 h-5 text-gray-500 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-300">Awaiting Specifications</p>
                      <p className="text-[10px] text-gray-500 font-light mt-1">Select project details on the left, then click synthesize to engage neural estimators.</p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
