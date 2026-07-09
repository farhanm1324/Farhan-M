import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Clock, Calendar, Download, Send, CreditCard, User, Layers, LogIn, LogOut, Ticket, Settings, ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { Order, Message, Invoice, Meeting } from '../types';

interface ClientDashboardProps {
  currentUserEmail: string;
  onSetUserEmail: (email: string) => void;
  onNavigate: (section: string) => void;
}

export default function ClientDashboard({ currentUserEmail, onSetUserEmail, onNavigate }: ClientDashboardProps) {
  // Auth state
  const [loginEmail, setLoginEmail] = useState(currentUserEmail);
  const [isLoggedIn, setIsLoggedIn] = useState(!!currentUserEmail);
  const [loading, setLoading] = useState(false);

  // Dashboard state
  const [clientOrders, setClientOrders] = useState<Order[]>([]);
  const [clientInvoices, setClientInvoices] = useState<Invoice[]>([]);
  const [clientMeetings, setClientMeetings] = useState<Meeting[]>([]);
  
  // Selected Order for focus detail
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Messages state for active order
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [newMsgText, setNewMsgText] = useState('');
  
  // Tab within dashboard
  const [activeDashTab, setActiveDashTab] = useState<'orders' | 'invoices' | 'meetings' | 'profile'>('orders');

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Fetch client data
  const fetchClientData = async (email: string) => {
    try {
      const [ordRes, invRes, meetRes] = await Promise.all([
        fetch(`/api/orders?email=${email}`),
        fetch(`/api/invoices?email=${email}`),
        fetch(`/api/meetings?email=${email}`)
      ]);
      const [ordData, invData, meetData] = await Promise.all([
        ordRes.json(),
        invRes.json(),
        meetRes.json()
      ]);
      setClientOrders(ordData);
      setClientInvoices(invData);
      setClientMeetings(meetData);
      
      if (ordData.length > 0) {
        setSelectedOrder(ordData[0]);
        fetchOrderMessages(ordData[0].id);
      }
    } catch (err) {
      console.error("Dashboard sync error:", err);
    }
  };

  const fetchOrderMessages = async (orderId: string) => {
    try {
      const res = await fetch(`/api/messages/${orderId}`);
      const data = await res.json();
      setChatMessages(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isLoggedIn && currentUserEmail) {
      fetchClientData(currentUserEmail);
    }
  }, [isLoggedIn, currentUserEmail]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginEmail.includes('@')) {
      alert("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      onSetUserEmail(loginEmail);
      setIsLoggedIn(true);
      setLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    onSetUserEmail('');
    setClientOrders([]);
    setClientInvoices([]);
    setClientMeetings([]);
    setSelectedOrder(null);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsgText.trim() || !selectedOrder) return;

    const payload = {
      orderId: selectedOrder.id,
      sender: 'client',
      text: newMsgText,
      senderName: selectedOrder.fullName
    };

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setChatMessages(prev => [...prev, data]);
      setNewMsgText('');

      // Auto response simulation for high quality feedback!
      setTimeout(async () => {
        const supportResponses = [
          "Thank you for your message! Our lead post-production engineer has been notified and is reviewing your specifications.",
          "We are currently updating the asset sequence. We will upload an active preview render for your feedback within 2-4 hours.",
          "Noted. Your reference style notes have been attached to the primary editor workspace layout."
        ];
        const randomResp = supportResponses[Math.floor(Math.random() * supportResponses.length)];
        
        const autoPayload = {
          orderId: selectedOrder.id,
          sender: 'admin',
          text: randomResp,
          senderName: "Faisal (Creative Director)"
        };

        const res2 = await fetch('/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(autoPayload)
        });
        const data2 = await res2.json();
        setChatMessages(prev => [...prev, data2]);
      }, 2000);

    } catch (err) {
      console.error(err);
    }
  };

  const handleSimulateInvoicePrint = (inv: Invoice) => {
    // Generate simulated printable layout popup
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Invoice ${inv.id} - MF Studio</title>
            <style>
              body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; background: #fff; }
              .header { display: flex; justify-content: space-between; border-bottom: 2px solid #eab308; pb: 20px; margin-bottom: 30px; }
              .invoice-title { font-size: 28px; font-weight: bold; color: #111; }
              .meta-sec { display: flex; justify-content: space-between; margin-bottom: 40px; font-size: 13px; line-height: 1.6; }
              table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
              th { background: #f4f4f5; text-align: left; padding: 12px; font-size: 12px; border-bottom: 2px solid #e4e4e7; }
              td { padding: 12px; font-size: 13px; border-bottom: 1px solid #e4e4e7; }
              .total-row { font-size: 16px; font-weight: bold; background: #fafafa; }
              .footer { text-align: center; color: #71717a; font-size: 11px; margin-top: 60px; border-top: 1px solid #e4e4e7; padding-top: 20px; }
            </style>
          </head>
          <body>
            <div class="header">
              <div>
                <h1 style="margin: 0; color: #111;">MF STUDIO</h1>
                <p style="color: #ca8a04; font-size: 11px; font-weight: bold; margin-top: 5px;">Besoke Cinematic Production & Web Engineering</p>
              </div>
              <div style="text-align: right;">
                <div class="invoice-title">INVOICE</div>
                <p style="margin: 5px 0 0 0; font-size: 14px; font-weight: bold;">${inv.id}</p>
              </div>
            </div>
            
            <div class="meta-sec">
              <div>
                <strong>Billed To:</strong><br />
                ${inv.clientName}<br />
                ${inv.clientEmail}
              </div>
              <div style="text-align: right;">
                <strong>Date Issued:</strong> ${inv.date}<br />
                <strong>Payment Due:</strong> ${inv.dueDate}<br />
                <strong>Invoice Status:</strong> <span style="color: ${inv.status === 'Paid' ? '#10b981' : '#f59e0b'}; font-weight: bold;">${inv.status.toUpperCase()}</span>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>DESCRIPTION</th>
                  <th style="text-align: right;">AMOUNT</th>
                </tr>
              </thead>
              <tbody>
                ${inv.items.map(item => `
                  <tr>
                    <td>${item.description}</td>
                    <td style="text-align: right;">$${item.amount.toLocaleString()}</td>
                  </tr>
                `).join('')}
                <tr class="total-row">
                  <td>Total Bill Amount (USD)</td>
                  <td style="text-align: right;">$${inv.amount.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div class="footer">
              <p>Designed and Certified by MF STUDIO. All rights reserved.</p>
              <p>For support queries, contact fsachannel1@gmail.com</p>
            </div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  // Auth gate render
  if (!isLoggedIn) {
    return (
      <section id="dashboard" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark min-h-screen flex items-center justify-center relative">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-950/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-950/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-md w-full glass-panel border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative text-left">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-400/20 flex items-center justify-center mx-auto">
              <LogIn className="w-6 h-6 text-gold-400" />
            </div>
            <h2 className="text-xl font-display font-bold text-white">Access Client Portal</h2>
            <p className="text-xs text-gray-500">Sign in to track orders, download master deliverables, and chat with designers.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-gray-400 uppercase">Your Registered Email</label>
              <input
                type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                placeholder="e.g. client@lux.ae"
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs tracking-wider uppercase hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
              ) : (
                <>
                  <span>Unlock Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Prompt quick test accounts */}
          <div className="pt-4 border-t border-white/5 space-y-2">
            <p className="text-[9px] font-mono text-gray-500 text-center uppercase tracking-wider">Quick Demo Entry</p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <button
                onClick={() => { setLoginEmail("fsachannel1@gmail.com"); onSetUserEmail("fsachannel1@gmail.com"); setIsLoggedIn(true); }}
                className="p-2 rounded bg-white/5 hover:bg-gold-500/10 border border-white/5 text-gray-400 hover:text-white transition-all text-center cursor-pointer truncate"
              >
                fsachannel1@gmail.com
              </button>
              <button
                onClick={() => { setLoginEmail("client@lux.ae"); onSetUserEmail("client@lux.ae"); setIsLoggedIn(true); }}
                className="p-2 rounded bg-white/5 hover:bg-gold-500/10 border border-white/5 text-gray-400 hover:text-white transition-all text-center cursor-pointer truncate"
              >
                client@lux.ae
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Loaded Dashboard Render
  return (
    <section id="dashboard" className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark min-h-screen text-left">
      <div className="max-w-7xl w-full mx-auto space-y-8">
        
        {/* Portal Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-luxury-slate/20 border border-white/5 p-4 sm:p-6 rounded-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-gold-400" />
              <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-semibold">Verified Client Hub</span>
            </div>
            <h2 className="text-2xl font-display font-bold text-white">Workspace: {currentUserEmail}</h2>
            <p className="text-xs text-gray-400 font-light font-sans">Securely manage production sequences, timeline approvals, and payment accounting.</p>
          </div>

          <div className="flex gap-2">
            {currentUserEmail === 'fsachannel1@gmail.com' && (
              <button
                onClick={() => onNavigate('admin')}
                className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-xl text-xs font-semibold text-purple-200 cursor-pointer"
              >
                Access Admin panel
              </button>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 text-xs font-medium text-gray-400 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Outer Navigation tabs */}
        <div className="flex border-b border-white/5 gap-2">
          {['orders', 'invoices', 'meetings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveDashTab(tab as any)}
              className={`px-4 py-2.5 text-xs font-semibold font-mono uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                activeDashTab === tab 
                  ? 'border-gold-400 text-white' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: LIST (Orders / Invoices / Meetings depending on tab) */}
          <div className="lg:col-span-4 space-y-4">
            
            {activeDashTab === 'orders' && (
              <>
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider">Your Project Orders</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-400">Total: {clientOrders.length}</span>
                </div>

                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {clientOrders.map((ord) => (
                    <div
                      key={ord.id}
                      onClick={() => { setSelectedOrder(ord); fetchOrderMessages(ord.id); }}
                      className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                        selectedOrder?.id === ord.id
                          ? 'border-gold-500/40 bg-luxury-slate/60 shadow-lg'
                          : 'border-white/5 bg-luxury-slate/20 hover:border-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono text-gold-400 font-semibold">{ord.id}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gold-400/10 text-gold-400">
                          {ord.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-white mt-2 line-clamp-1">
                        {ord.projectType.toUpperCase()} - {ord.serviceCategory}
                      </h4>
                      <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mt-3">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {ord.deadline}</span>
                        <span className="text-gray-300 font-semibold">{ord.budget}</span>
                      </div>
                    </div>
                  ))}
                  {clientOrders.length === 0 && (
                    <div className="p-8 text-center text-gray-500 border border-dashed border-white/5 rounded-xl text-xs font-mono">
                      No orders found. Set up your first order project using our main form.
                    </div>
                  )}
                </div>
              </>
            )}

            {activeDashTab === 'invoices' && (
              <>
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider">Billing Statements</h3>
                <div className="space-y-3">
                  {clientInvoices.map((inv) => (
                    <div key={inv.id} className="p-4 rounded-xl bg-luxury-slate/20 border border-white/5 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-gray-400 font-semibold">{inv.id}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline pt-1">
                        <span className="text-lg font-bold text-white">${inv.amount.toLocaleString()}</span>
                        <span className="text-[10px] text-gray-500 font-mono">Due: {inv.dueDate}</span>
                      </div>
                      <div className="flex gap-2 pt-2 border-t border-white/5">
                        <button
                          onClick={() => handleSimulateInvoicePrint(inv)}
                          className="flex-1 py-1.5 rounded bg-white/5 text-[10px] font-mono text-gray-300 hover:text-white border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF Statement</span>
                        </button>
                        {inv.status !== 'Paid' && (
                          <button
                            onClick={() => alert("Redirecting to secured checkout... Simulation Complete. Use test credentials.")}
                            className="flex-1 py-1.5 rounded bg-gold-500 text-[10px] font-mono text-black font-semibold hover:bg-gold-400 transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>Pay Statement</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {clientInvoices.length === 0 && (
                    <div className="p-8 text-center text-gray-500 border border-dashed border-white/5 rounded-xl text-xs font-mono">
                      No invoices found.
                    </div>
                  )}
                </div>
              </>
            )}

            {activeDashTab === 'meetings' && (
              <>
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider">Scheduled Briefing Sessions</h3>
                <div className="space-y-3">
                  {clientMeetings.map((meet) => (
                    <div key={meet.id} className="p-4 rounded-xl bg-luxury-slate/20 border border-white/5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-gold-400 font-semibold">{meet.platform}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">
                          {meet.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-white">Client Creative Alignment Briefing</p>
                      <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-gold-400" /> {meet.date}</span>
                        <span className="text-gray-300 font-semibold">{meet.time} UTC</span>
                      </div>
                    </div>
                  ))}
                  {clientMeetings.length === 0 && (
                    <div className="p-8 text-center text-gray-500 border border-dashed border-white/5 rounded-xl text-xs font-mono">
                      No briefings scheduled. Realign using the calendar booker.
                    </div>
                  )}
                </div>
              </>
            )}

          </div>

          {/* RIGHT: TRACKER & LIVE CHAT (If selected order is active) */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {selectedOrder && activeDashTab === 'orders' ? (
                <motion.div
                  key={selectedOrder.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6 text-left"
                >
                  
                  {/* PROJECT TRACKER PERCENTAGE & TIMELINE */}
                  <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/5 space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="space-y-0.5">
                        <p className="text-[10px] font-mono text-gray-500 uppercase">Interactive Timeline Status</p>
                        <h3 className="text-sm font-semibold text-white">Production Progression: {selectedOrder.id}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-mono font-bold text-gold-400">{selectedOrder.progressPercentage}%</span>
                      </div>
                    </div>

                    {/* Dynamic loading slider bar */}
                    <div className="h-2 rounded bg-black/40 overflow-hidden relative">
                      <div 
                        style={{ width: `${selectedOrder.progressPercentage}%` }} 
                        className="h-full bg-gradient-to-r from-blue-500 to-gold-400 rounded transition-all duration-500" 
                      />
                    </div>

                    {/* Dynamic Stages steps (Order Received -> Planning -> Editing -> Review -> Revision -> Rendering -> Quality Check -> Completed) */}
                    <div className="grid grid-cols-2 sm:grid-cols-8 gap-3 sm:gap-2">
                      {['Received', 'Planning', 'Editing', 'Review', 'Revision', 'Rendering', 'QC', 'Completed'].map((stage, i) => {
                        const stagesMap: any = { 'QC': 'Quality Check' };
                        const fullStageName = stagesMap[stage] || stage;
                        const isCurrent = selectedOrder.status === fullStageName;
                        const isPassed = ['Received', 'Planning', 'Editing', 'Review', 'Revision', 'Rendering', 'Quality Check', 'Completed'].indexOf(fullStageName) <= ['Received', 'Planning', 'Editing', 'Review', 'Revision', 'Rendering', 'Quality Check', 'Completed'].indexOf(selectedOrder.status);

                        return (
                          <div key={stage} className="text-center space-y-1">
                            <div className={`w-4 h-4 rounded-full mx-auto flex items-center justify-center transition-all ${
                              isCurrent ? 'bg-gold-500 shadow shadow-gold-400 scale-110' : isPassed ? 'bg-blue-500' : 'bg-white/10'
                            }`}>
                              {isPassed && <CheckCircle className="w-3.5 h-3.5 text-black" />}
                            </div>
                            <p className={`text-[9px] font-mono transition-colors ${
                              isCurrent ? 'text-gold-400 font-bold' : isPassed ? 'text-gray-300' : 'text-gray-600'
                            }`}>
                              {stage}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* DOUBLE LAYOUT: FILE PREVIEW & IMMERSIVE LIVE CHAT */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* File outputs & Downloads */}
                    <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
                      <div className="space-y-4 text-left">
                        <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                          <Layers className="w-4 h-4 text-gold-400" />
                          <h4 className="text-xs font-mono text-white uppercase font-bold">Deliverables Vault</h4>
                        </div>
                        <p className="text-[11px] text-gray-400">Once master cuts are locked, your secure download bundles appear below.</p>
                        
                        <div className="space-y-2">
                          {selectedOrder.uploadedFiles && selectedOrder.uploadedFiles.length > 0 ? (
                            selectedOrder.uploadedFiles.map((file, idx) => (
                              <div key={idx} className="flex justify-between items-center p-2.5 rounded bg-black/40 border border-white/5 text-[10px] text-gray-300">
                                <span>{file.name}</span>
                                <button
                                  onClick={() => alert(`Simulating high-resolution master asset download... File: ${file.name}`)}
                                  className="w-7 h-7 rounded bg-white/5 hover:bg-gold-500 hover:text-black flex items-center justify-center text-gray-400 hover:scale-105 transition-all cursor-pointer border border-white/5"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))
                          ) : (
                            <p className="text-[10px] text-gray-500 font-mono">No deliverable assets uploaded yet.</p>
                          )}
                        </div>
                      </div>

                      <div className="p-3.5 rounded bg-gold-500/5 border border-gold-400/10 space-y-2 text-[10px] leading-relaxed text-gray-300 font-sans font-light mt-4">
                        <p className="font-bold text-white flex items-center gap-1.5 uppercase tracking-wide"><ShieldCheck className="w-4.5 h-4.5 text-emerald-400" /> Digital Assurance</p>
                        <p>All delivered folders contain uncompressed ProRes/WAV masters and Adobe project vaults securely archived.</p>
                      </div>
                    </div>

                    {/* Integrated Live Chat Messenger */}
                    <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col h-[340px] justify-between">
                      <div className="flex items-center gap-2 border-b border-white/5 pb-2 shrink-0">
                        <MessageSquare className="w-4 h-4 text-gold-400 animate-bounce" />
                        <h4 className="text-xs font-mono text-white uppercase font-bold">Workspace Chat</h4>
                      </div>

                      {/* Chat messages stream */}
                      <div ref={chatContainerRef} className="flex-1 overflow-y-auto space-y-3 py-3 pr-1 text-[11px] max-h-[190px]">
                        {chatMessages.map((msg) => {
                          const isAdmin = msg.sender === 'admin';
                          return (
                            <div key={msg.id} className={`flex flex-col ${isAdmin ? 'items-start' : 'items-end'}`}>
                              <span className="text-[8px] text-gray-500 font-mono mb-0.5">{msg.senderName} ({new Date(msg.timestamp).toLocaleTimeString()})</span>
                              <div className={`p-2.5 rounded-xl max-w-[85%] font-sans text-left leading-relaxed ${
                                isAdmin ? 'bg-luxury-slate border border-white/5 text-gray-200 rounded-tl-none' : 'bg-gold-500 text-black font-semibold rounded-tr-none'
                              }`}>
                                {msg.text}
                              </div>
                            </div>
                          );
                        })}
                        {chatMessages.length === 0 && (
                          <p className="text-center text-gray-500 text-[10px] font-mono py-8">Begin your project briefing dialogue with our creative manager.</p>
                        )}
                      </div>

                      {/* Msg Sender Input */}
                      <form onSubmit={handleSendMessage} className="flex gap-2 shrink-0 pt-2 border-t border-white/5">
                        <input
                          type="text" value={newMsgText} onChange={e => setNewMsgText(e.target.value)}
                          placeholder="Type briefing instruction..."
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                        />
                        <button
                          type="submit"
                          className="w-9 h-9 rounded-xl bg-gold-500 hover:bg-gold-400 text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
                        >
                          <Send className="w-4.5 h-4.5" />
                        </button>
                      </form>
                    </div>

                  </div>

                </motion.div>
              ) : (
                <div className="p-16 rounded-2xl border border-dashed border-white/5 text-center flex flex-col items-center justify-center text-gray-500 font-mono space-y-2 bg-black/20">
                  <Ticket className="w-10 h-10 text-gray-600 animate-pulse" />
                  <p className="text-xs font-semibold text-gray-400">No active project selected</p>
                  <p className="text-[10px] text-gray-600">Select an order block from the left nav bar to inspect dynamic timeline tracking and sync communication threads.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
