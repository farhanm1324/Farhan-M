import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Video, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';

interface MeetingSchedulerProps {
  currentUserEmail: string;
  onSetClientTab: (tab: string) => void;
}

export default function MeetingScheduler({ currentUserEmail, onSetClientTab }: MeetingSchedulerProps) {
  // Booking fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(currentUserEmail);
  const [projectType, setProjectType] = useState('video');
  const [goal, setGoal] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-07-15');
  const [selectedTime, setSelectedTime] = useState('11:00');
  
  // States
  const [loading, setLoading] = useState(false);
  const [bookedSession, setBookedSession] = useState<any | null>(null);

  const dates = [
    { label: 'Wed, Jul 15', value: '2026-07-15' },
    { label: 'Thu, Jul 16', value: '2026-07-16' },
    { label: 'Fri, Jul 17', value: '2026-07-17' },
    { label: 'Mon, Jul 20', value: '2026-07-20' },
    { label: 'Tue, Jul 21', value: '2026-07-21' }
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'
  ];

  const handleBookSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert("Please provide credentials.");
      return;
    }
    setLoading(true);

    const payload = {
      clientName: fullName,
      clientEmail: email,
      projectType,
      date: selectedDate,
      time: selectedTime,
      goal,
      platform: 'Google Meet'
    };

    try {
      const res = await fetch('/api/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setBookedSession(data.meeting);
      }
    } catch (err) {
      console.error(err);
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 px-4 sm:px-6 lg:px-8 bg-black/40 relative border-t border-white/5">
      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Creative Alignment</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Book a Production Strategy Call
          </h2>
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Align one-on-one with Faisal or our lead website architect. Review storyboards, budget milestones, and lock production flow.
          </p>
        </div>

        {/* Content Box */}
        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden grid grid-cols-1 md:grid-cols-12 text-left">
          
          <AnimatePresence mode="wait">
            {bookedSession ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="md:col-span-12 p-8 sm:p-12 text-center space-y-6 flex flex-col items-center justify-center bg-black/60"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-400/25 flex items-center justify-center text-gold-400">
                  <CheckCircle className="w-8 h-8 text-gold-400 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest">Meeting Registered</span>
                  <h3 className="text-2xl font-display font-bold text-white">Creative Strategy Session Locked!</h3>
                  <p className="text-xs text-gray-400 max-w-md mx-auto">
                    A secure calendar confirmation and a Google Meet link have been dispatched to <strong>{bookedSession.clientEmail}</strong>.
                  </p>
                </div>

                {/* Session Card details */}
                <div className="p-5 rounded-xl bg-luxury-slate/40 border border-white/10 max-w-sm w-full space-y-3 text-left">
                  <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-mono">INVITEE</span>
                    <span className="text-white font-semibold">{bookedSession.clientName}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-mono">DATE / TIME</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-400" />
                      {bookedSession.date} @ {bookedSession.time} UTC
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-mono">PLATFORM</span>
                    <span className="text-blue-400 font-semibold flex items-center gap-1">
                      <Video className="w-3.5 h-3.5" />
                      Google Meet
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setBookedSession(null)}
                  className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  Schedule Another Session
                </button>
              </motion.div>
            ) : (
              <>
                {/* Left side: Guide and scheduler selectors */}
                <div className="md:col-span-7 p-6 sm:p-8 space-y-6 bg-black/40">
                  <div className="space-y-3">
                    <h3 className="text-sm font-mono text-white uppercase font-bold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-gold-400" />
                      Choose Briefing Window
                    </h3>
                    <p className="text-xs text-gray-400">Select standard dates and active time slots based on Central European Time (CET) availability.</p>
                  </div>

                  {/* Dates selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Available Dates</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {dates.map((d) => (
                        <button
                          type="button" key={d.value}
                          onClick={() => setSelectedDate(d.value)}
                          className={`p-2.5 rounded-lg text-[10px] font-mono text-center font-semibold border transition-all cursor-pointer ${
                            selectedDate === d.value
                              ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                              : 'border-white/5 bg-white/5 text-gray-400 hover:text-white'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Times selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Available Hours (UTC)</label>
                    <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                      {timeSlots.map((ts) => (
                        <button
                          type="button" key={ts}
                          onClick={() => setSelectedTime(ts)}
                          className={`p-2 rounded-lg text-[10px] font-mono text-center transition-all cursor-pointer ${
                            selectedTime === ts
                              ? 'border-gold-500 bg-gold-500/10 text-gold-400 font-bold'
                              : 'border-white/5 bg-white/5 text-gray-400 hover:text-white'
                          }`}
                        >
                          {ts}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-gold-500/5 border border-gold-400/10 rounded-xl flex items-start gap-2.5">
                    <AlertCircle className="w-4.5 h-4.5 text-gold-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] leading-relaxed text-gray-400 font-sans font-light">
                      If your team requires custom timelines or NDA integrations prior to disclosure, please note this in the creative brief description.
                    </p>
                  </div>
                </div>

                {/* Right side: Input fields */}
                <form onSubmit={handleBookSession} className="md:col-span-5 p-6 sm:p-8 space-y-5 bg-luxury-dark border-t md:border-t-0 md:border-l border-white/5">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">Step 2</span>
                    <h3 className="text-sm font-semibold text-white">Your Credentials</h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Full Name *</label>
                    <input
                      type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                      placeholder="Faisal Al-Saeed"
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Registered Email *</label>
                    <input
                      type="email" required value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="e.g. fsachannel1@gmail.com"
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Target Project Type</label>
                    <select
                      value={projectType} onChange={e => setProjectType(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                    >
                      <option value="video">Cinematic Video Sequences</option>
                      <option value="website">High-Performance Web Apps</option>
                      <option value="design">Graphic / Brand Kits</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase">Creative Goal</label>
                    <textarea
                      value={goal} onChange={e => setGoal(e.target.value)} rows={3}
                      placeholder="Briefly state target topics or reference files you would like to discuss..."
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-gold-400 font-sans leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit" disabled={loading}
                    className="w-full py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-black font-semibold text-xs uppercase tracking-wide transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {loading ? (
                      <div className="w-3.5 h-3.5 rounded-full border border-black border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" />
                        <span>Lock Briefing Window</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
