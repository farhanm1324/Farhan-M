import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, MessageSquare, X, Send, User, ChevronUp, Layers, LogIn, Cpu, Play, Sparkles } from 'lucide-react';

import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import OrderForm from './components/OrderForm';
import MeetingScheduler from './components/MeetingScheduler';
import ClientDashboard from './components/ClientDashboard';
import AdminPortal from './components/AdminPortal';
import Blog from './components/Blog';
import FAQs from './components/FAQs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiVideoGenerator from './components/AiVideoGenerator';

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'dashboard' | 'admin' | 'ai-generator'>('home');
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [scrolled, setScrolled] = useState(false);
  
  // Preset order states from AI Generator Sandbox
  const [presetDescription, setPresetDescription] = useState('');
  const [presetNotes, setPresetNotes] = useState('');
  
  // Floating Live Chat widget state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'faisal'; text: string; time: string }[]>([
    { sender: 'faisal', text: "Peace! Faisal here, Creative Director of MF Studio. How can we elevate your content or construct your website today?", time: 'Just now' }
  ]);
  const [newChatText, setNewChatText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    setActiveView('home');
    setTimeout(() => {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNavigateToOrder = (presetPrompt: string, presetText: string, presetStyle: string) => {
    setPresetDescription(`Realistic AI Video Backdrop Prompt: ${presetPrompt}\n\nBurn-In Text Overlay: "${presetText}"`);
    setPresetNotes(`Style Preset Selected: ${presetStyle}\nPlease render this video according to the interactive sandbox styling blueprint.`);
    setActiveView('home');
    setTimeout(() => {
      const el = document.getElementById('order-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const handleOrderSuccess = (orderId: string, email: string) => {
    setCurrentUserEmail(email);
    setActiveView('dashboard');
    setTimeout(() => {
      alert(`Bespoke Order ${orderId} registered successfully! Welcome to your digital production workspace.`);
    }, 300);
  };

  const handleSendMessageToFaisal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatText.trim()) return;

    setChatMessages(prev => [...prev, { sender: 'user', text: newChatText, time: 'Just now' }]);
    setNewChatText('');
    setIsTyping(true);

    // Simulate smart Faisal agent response using Gemini prompt proxy pattern
    setTimeout(() => {
      const responses = [
        "That sounds incredible. We specialize in exactly that style. Let's lock in a Creative Briefing Call or drop a project request using our Order Form!",
        "Understood. For high-retention post production, our editors use Adobe Premiere and DaVinci Resolve. The average turnaround for first cuts is 3-5 days. Let's coordinate!",
        "Yes, we build our web platforms with high-performance React and Node.js. Extremely SEO-optimized. Shall we organize a brief call to align on storyboards?"
      ];
      const randomResp = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { sender: 'faisal', text: randomResp, time: 'Just now' }]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <div className="bg-luxury-dark text-white min-h-screen font-sans selection:bg-gold-500 selection:text-black">
      
      {/* Premium Sticky Glass Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/85 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo brand */}
          <div onClick={() => setActiveView('home')} className="flex items-center gap-2 cursor-pointer group">
            <span className="font-display font-black text-lg sm:text-xl tracking-widest text-white group-hover:text-gold-400 transition-colors">
              MF STUDIO
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          </div>

          {/* Navigation link anchors */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-gray-400">
            <button onClick={() => handleNavigate('services')} className="hover:text-white transition-colors cursor-pointer">Services</button>
            <button onClick={() => handleNavigate('portfolio')} className="hover:text-white transition-colors cursor-pointer">Portfolio</button>
            <button onClick={() => handleNavigate('pricing')} className="hover:text-white transition-colors cursor-pointer">Pricing</button>
            <button onClick={() => handleNavigate('booking')} className="hover:text-white transition-colors cursor-pointer">Briefings</button>
            <button 
              onClick={() => setActiveView('ai-generator')} 
              className={`hover:text-white transition-all cursor-pointer flex items-center gap-1 px-2.5 py-1 rounded bg-gold-500/10 border border-gold-400/25 text-gold-400 font-bold ${activeView === 'ai-generator' ? 'bg-gold-500 text-black border-transparent' : ''}`}
            >
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span>AI Lab</span>
            </button>
            <button onClick={() => handleNavigate('blog')} className="hover:text-white transition-colors cursor-pointer">Blog</button>
            <button onClick={() => handleNavigate('faq')} className="hover:text-white transition-colors cursor-pointer">FAQs</button>
            <button onClick={() => handleNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">Contact</button>
          </nav>

          {/* Action portals and auth states */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                activeView === 'dashboard'
                  ? 'bg-gold-500 text-black font-bold shadow-lg shadow-gold-500/10'
                  : 'bg-white/5 text-gray-300 hover:text-white border border-white/10 hover:bg-white/10'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{currentUserEmail ? 'Portal active' : 'Client Login'}</span>
            </button>

            {currentUserEmail === 'fsachannel1@gmail.com' && (
              <button
                onClick={() => setActiveView('admin')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeView === 'admin'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-600/20'
                }`}
              >
                Super Admin
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Primary Routing view render */}
      <main className="pt-20">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-0"
            >
              <Hero onNavigate={handleNavigate} onSetClientTab={() => {}} />
              <Services onNavigate={handleNavigate} />
              <WhyChooseUs />
              <Portfolio />
              <Testimonials />
              <Pricing onNavigate={handleNavigate} />
              <section id="order-form-section">
                <OrderForm 
                  onOrderSuccess={handleOrderSuccess} 
                  onSetClientTab={() => {}} 
                  presetDescription={presetDescription}
                  presetNotes={presetNotes}
                />
              </section>
              <MeetingScheduler currentUserEmail={currentUserEmail} onSetClientTab={() => {}} />
              <Blog />
              <FAQs />
              <Contact />
            </motion.div>
          )}

          {activeView === 'ai-generator' && (
            <motion.div
              key="ai-generator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <AiVideoGenerator onNavigateToOrder={handleNavigateToOrder} />
            </motion.div>
          )}

          {activeView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <ClientDashboard
                currentUserEmail={currentUserEmail}
                onSetUserEmail={setCurrentUserEmail}
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}

          {activeView === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <AdminPortal currentUserEmail={currentUserEmail} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer layout */}
      <Footer onNavigate={handleNavigate} />

      {/* FLOATING LIVE CHAT WIDGET & CHAT BUBBLE */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
        
        {/* Expanded Live Chat Panel */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-80 sm:w-96 rounded-2xl bg-luxury-dark border border-white/10 shadow-2xl overflow-hidden text-left flex flex-col h-[400px] justify-between relative"
            >
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-gold-600 to-gold-400 text-black flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-black/10 border border-black/15 flex items-center justify-center font-bold text-xs">
                    FA
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">Faisal Al-Saeed</h4>
                    <p className="text-[9px] opacity-75 font-mono">Creative Director • Online</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center hover:bg-black/30 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message thread stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-luxury-slate/20">
                {chatMessages.map((msg, idx) => {
                  const isFaisal = msg.sender === 'faisal';
                  return (
                    <div key={idx} className={`flex ${isFaisal ? 'justify-start' : 'justify-end'}`}>
                      <div className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                        isFaisal 
                          ? 'bg-luxury-slate border border-white/5 text-gray-200 rounded-tl-none' 
                          : 'bg-gold-500 text-black font-semibold rounded-tr-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="p-3 rounded-xl bg-luxury-slate border border-white/5 text-gray-400 rounded-tl-none flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce delay-100" />
                      <div className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                )}
              </div>

              {/* Sender Form */}
              <form onSubmit={handleSendMessageToFaisal} className="p-3 bg-black/60 border-t border-white/10 flex gap-2 shrink-0">
                <input
                  type="text" value={newChatText} onChange={e => setNewChatText(e.target.value)}
                  placeholder="Ask about retention rates or websites..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-400"
                />
                <button
                  type="submit"
                  className="w-9 h-9 rounded-xl bg-gold-500 hover:bg-gold-400 text-black flex items-center justify-center shrink-0 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bubble Action */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-black flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-gold-400/20"
        >
          {isChatOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 animate-pulse" />}
        </button>
      </div>

    </div>
  );
}
