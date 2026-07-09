import { useState } from 'react';
import React from 'react';
import { Mail, ArrowRight, ShieldCheck, Instagram, Youtube, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-black text-gray-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 text-left text-xs">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        
        {/* Column 1: Brand details */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-white text-lg tracking-widest">MF STUDIO</span>
          </div>
          <p className="text-gray-500 font-sans font-light leading-relaxed">
            Professional Video Editing • Website Development • Creative Digital Solutions. High-retention virals and robust full-stack systems tailored for global brands.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gold-400 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gold-400 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gold-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-mono text-white uppercase tracking-wider font-bold">Services</h4>
          <ul className="space-y-2 font-sans font-light">
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Video Editing</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Motion Graphics</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Web Development</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Thumbnail Design</button></li>
          </ul>
        </div>

        {/* Column 3: Portals */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-mono text-white uppercase tracking-wider font-bold">Client Hub</h4>
          <ul className="space-y-2 font-sans font-light">
            <li><button onClick={() => onNavigate('dashboard')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Access Dashboard</button></li>
            <li><button onClick={() => onNavigate('order')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Book custom project</button></li>
            <li><button onClick={() => onNavigate('booking')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Book briefings</button></li>
            <li><button onClick={() => onNavigate('blog')} className="hover:text-gold-400 transition-colors text-left cursor-pointer">Blog Intel</button></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-mono text-white uppercase tracking-wider font-bold">Creative Bulletins</h4>
          <p className="text-gray-500 font-sans font-light leading-relaxed">
            Get high-retention post-production blueprints and growth updates directly to your inbox.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input
                type="email" required value={newsletterEmail} onChange={e => setNewsletterEmail(e.target.value)}
                placeholder="fsachannel1@gmail.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
              />
            </div>
            <button
              type="submit"
              className="px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-semibold text-xs flex items-center justify-center cursor-pointer transition-all shrink-0"
            >
              {subscribed ? 'Applied!' : <ArrowRight className="w-4.5 h-4.5" />}
            </button>
          </form>

          <div className="flex items-center gap-1.5 text-[10px] text-gray-600 font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Spam-Free Algorithmic Dispatch</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl w-full mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600">
        <p>© {new Date().getFullYear()} MF Studio Productions FZ LLC. All rights reserved.</p>
        <div className="flex gap-4 font-mono text-[10px]">
          <span className="hover:text-gray-400 cursor-pointer">PRIVACY SYSTEM</span>
          <span>•</span>
          <span className="hover:text-gray-400 cursor-pointer">TERMS OF DISCLOSURE</span>
        </div>
      </div>
    </footer>
  );
}
