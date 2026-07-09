import { useState } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, Globe, Shield, Instagram, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setLoading(true);

    const payload = {
      orderId: 'CONTACT-FORM',
      sender: 'client',
      text: `[CONTACT SUBMISSION - SUBJECT: ${subject || 'No Subject'}]\n\n${message}`,
      senderName: name
    };

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSuccess(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch (err) {
      console.error(err);
      alert("Submission exception. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark relative border-t border-white/5 text-left">
      <div className="max-w-7xl w-full mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Initiate Global Communications
          </h2>
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Our creative engineers and producers are ready to assist you. Submit an encrypted briefing request or locate our physical headquarters.
          </p>
        </div>

        {/* Double Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Form Block (Left) */}
          <div className="lg:col-span-7 glass-panel rounded-2xl border border-white/5 p-6 sm:p-8 relative">
            
            {success ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-400/20 flex items-center justify-center mx-auto text-gold-400">
                  <Shield className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-base font-semibold text-white">Message Transmitted</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Your encrypted briefing package has been logged. Our corporate director will touch base within 2 business hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-gold-500 hover:text-black border border-white/10 text-xs font-mono text-gray-300 hover:text-white rounded transition-all cursor-pointer"
                >
                  Draft Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Your Name *</label>
                    <input
                      type="text" required value={name} onChange={e => setName(e.target.value)}
                      placeholder="Faisal Al-Saeed"
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Your Email *</label>
                    <input
                      type="email" required value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="fsachannel1@gmail.com"
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Inquiry Subject</label>
                  <input
                    type="text" value={subject} onChange={e => setSubject(e.target.value)}
                    placeholder="e.g. YouTube Long-term Post Production Retainer"
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase">Briefing Details *</label>
                  <textarea
                    required value={message} onChange={e => setMessage(e.target.value)} rows={5}
                    placeholder="Provide specific metrics, scale, references or budget parameters..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans leading-relaxed"
                  />
                </div>

                <button
                  type="submit" disabled={loading}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs tracking-wider uppercase hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {loading ? (
                    <div className="w-3.5 h-3.5 rounded-full border border-black border-t-transparent animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

          {/* Location details card (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Office Spec Card */}
            <div className="glass-panel rounded-2xl border border-white/5 p-6 space-y-5 flex-1">
              <h3 className="text-sm font-mono text-white uppercase font-bold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" /> Physical Coordinates
              </h3>
              
              <div className="space-y-4 text-xs font-sans text-gray-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">MF Studio Productions FZ LLC</p>
                    <p className="font-light text-gray-400 mt-0.5">Dubai Media City, Building 8, Level 4, Office 412, Dubai, United Arab Emirates</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Digital Dispatch</p>
                    <p className="font-light text-gray-400 mt-0.5">fsachannel1@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Social Coordinates</p>
                    <p className="font-light text-gray-400 mt-0.5">@mfstudio.ae</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Callout banner */}
            <div className="p-5 rounded-2xl bg-gold-500/5 border border-gold-400/10 space-y-2 text-[10px] leading-relaxed text-gray-400">
              <p className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <MessageSquare className="w-4.5 h-4.5 text-gold-400 shrink-0" />
                Live Client SLA Assurance
              </p>
              <p>
                All project requests are vetted by Faisal and assigned a senior video or web engineer within 2 hours. Creative briefing channels are encrypted.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
