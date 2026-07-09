import { useState, useEffect } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, BarChart3, Users, DollarSign, ListOrdered, Calendar, ArrowUpRight, CheckCircle, Clock, Trash2, UserPlus, Upload, Sparkles, FolderKanban, Settings2 } from 'lucide-react';
import { Order, Invoice, Meeting, Coupon } from '../types';

interface AdminPortalProps {
  currentUserEmail: string;
}

export default function AdminPortal({ currentUserEmail }: AdminPortalProps) {
  // Access control check
  const isSuperAdmin = currentUserEmail === 'fsachannel1@gmail.com';

  // State arrays
  const [orders, setOrders] = useState<Order[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [admins, setAdmins] = useState<any[]>([]);
  const [coupons, setCoupons] = useState<any[]>([]);

  // Selected object for edit actions
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Status edit fields
  const [statusInput, setStatusInput] = useState('Editing');
  const [progressInput, setProgressInput] = useState(50);
  const [adminNote, setAdminNote] = useState('');
  const [previewUrlInput, setPreviewUrlInput] = useState('');
  const [finalFilesInput, setFinalFilesInput] = useState('');
  
  // Coupon creation fields
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(15);
  const [newCouponDesc, setNewCouponDesc] = useState('');
  
  // Sub-admin creation fields
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('Editor');

  // Load backend stores
  const fetchAdminDashboardData = async () => {
    try {
      const [ordRes, invRes, meetRes, admRes, cpnRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/invoices'),
        fetch('/api/meetings'),
        fetch('/api/admins'),
        fetch('/api/coupons')
      ]);
      const [ordData, invData, meetData, admData, cpnData] = await Promise.all([
        ordRes.json(),
        invRes.json(),
        meetRes.json(),
        admRes.json(),
        cpnRes.json()
      ]);
      setOrders(ordData);
      setInvoices(invData);
      setMeetings(meetData);
      setAdmins(admData);
      setCoupons(cpnData);
      
      if (ordData.length > 0 && !selectedOrder) {
        setSelectedOrder(ordData[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAdminDashboardData();
  }, []);

  const handleUpdateOrderStatus = async () => {
    if (!selectedOrder) return;
    try {
      const res = await fetch(`/api/orders/${selectedOrder.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: statusInput,
          progressPercentage: Number(progressInput),
          note: adminNote,
          uploadedPreviewUrl: previewUrlInput || undefined,
          finalFilesUrl: finalFilesInput || undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        alert("Order status synchronized successfully!");
        fetchAdminDashboardData();
        setSelectedOrder(null);
        setAdminNote('');
        setPreviewUrlInput('');
        setFinalFilesInput('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: newCouponCode,
          discount: newCouponDiscount,
          description: newCouponDesc
        })
      });
      const data = await res.json();
      if (data.success) {
        setCoupons(data.coupons);
        setNewCouponCode('');
        setNewCouponDesc('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail) return;
    try {
      const res = await fetch('/api/admins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newAdminEmail,
          name: newAdminName,
          role: newAdminRole
        })
      });
      if (res.ok) {
        fetchAdminDashboardData();
        setNewAdminEmail('');
        setNewAdminName('');
      } else {
        const errorData = await res.json();
        alert(errorData.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAdmin = async (email: string) => {
    if (email === 'fsachannel1@gmail.com') {
      alert("Super Admin 'fsachannel1@gmail.com' is immutable and permanently retained as Owner.");
      return;
    }
    if (!confirm(`Revoke admin credentials for ${email}?`)) return;
    try {
      const res = await fetch(`/api/admins/${email}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setAdmins(data.admins);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Safe Guard: If visitor is NOT fsachannel1@gmail.com, lock portal down gracefully
  if (!isSuperAdmin) {
    return (
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full glass-panel border border-red-500/10 p-8 rounded-2xl text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto text-red-500">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-display font-bold text-white">Security Violation</h2>
          <p className="text-xs text-gray-500 leading-relaxed font-sans font-light">
            Super Admin permission is locked to <strong className="text-gold-400">fsachannel1@gmail.com</strong>. Your current active credentials do not grant administrative modifications.
          </p>
          <div className="p-3 bg-white/5 border border-white/5 rounded text-[10px] font-mono text-gray-400">
            Current User: {currentUserEmail || "ANONYMOUS_PROSPECT"}
          </div>
        </div>
      </section>
    );
  }

  // Calculate high-level financial metrics from invoices
  const totalEarnings = invoices.reduce((sum, inv) => inv.status === 'Paid' ? sum + inv.amount : sum, 0);
  const pendingEarnings = invoices.reduce((sum, inv) => inv.status === 'Pending' ? sum + inv.amount : sum, 0);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-luxury-dark text-left min-h-screen">
      <div className="max-w-7xl w-full mx-auto space-y-10">
        
        {/* Title Brand */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              SYSTEM CONSOLE (LIVE)
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">Owner Portal: Faisal</h2>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Master Console Active</span>
          </div>
        </div>

        {/* Dynamic Analytics Widgets Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="glass-panel p-5 rounded-xl border border-white/5 relative">
            <div className="flex justify-between items-start text-gray-500">
              <span className="text-[10px] font-mono uppercase">Gross Paid Earnings</span>
              <DollarSign className="w-4.5 h-4.5 text-gold-400" />
            </div>
            <p className="text-2xl font-display font-bold text-white mt-2">${totalEarnings.toLocaleString()}</p>
            <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1 mt-2">
              <ArrowUpRight className="w-3 h-3" /> +28.4% monthly scale
            </span>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/5">
            <div className="flex justify-between items-start text-gray-500">
              <span className="text-[10px] font-mono uppercase">Outstanding Receivables</span>
              <Clock className="w-4.5 h-4.5 text-yellow-500" />
            </div>
            <p className="text-2xl font-display font-bold text-white mt-2">${pendingEarnings.toLocaleString()}</p>
            <span className="text-[9px] text-gray-500 font-mono mt-2">Invoiced outstanding</span>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/5">
            <div className="flex justify-between items-start text-gray-500">
              <span className="text-[10px] font-mono uppercase">Active Video sequences</span>
              <ListOrdered className="w-4.5 h-4.5 text-blue-400" />
            </div>
            <p className="text-2xl font-display font-bold text-white mt-2">
              {orders.filter(o => o.status !== 'Completed').length}
            </p>
            <span className="text-[9px] text-blue-400 font-mono mt-2">Pending final QC release</span>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-white/5">
            <div className="flex justify-between items-start text-gray-500">
              <span className="text-[10px] font-mono uppercase">Client Alignment Briefs</span>
              <Calendar className="w-4.5 h-4.5 text-purple-400" />
            </div>
            <p className="text-2xl font-display font-bold text-white mt-2">
              {meetings.filter(m => m.status === 'Scheduled').length}
            </p>
            <span className="text-[9px] text-purple-400 font-mono mt-2">Zoom/Meet sessions booked</span>
          </div>
        </div>

        {/* Middle Double Grid: Order management & Admin credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order Manipulation Panel (Left) */}
          <div className="lg:col-span-8 glass-panel rounded-2xl border border-white/5 p-5 sm:p-6 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-sm font-mono text-white uppercase font-bold">Active Orders Management</h3>
                <p className="text-[10px] text-gray-500">Select an order sequence to alter production parameters or deliver final master bundles.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Order selector list */}
              <div className="space-y-2.5 max-h-[350px] overflow-y-auto md:col-span-1 pr-1.5">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    onClick={() => {
                      setSelectedOrder(ord);
                      setStatusInput(ord.status);
                      setProgressInput(ord.progressPercentage);
                    }}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      selectedOrder?.id === ord.id
                        ? 'border-gold-500/40 bg-black/40'
                        : 'border-white/5 hover:border-white/10 bg-black/20'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-gold-400 font-bold">{ord.id}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-400">{ord.status}</span>
                    </div>
                    <p className="text-[11px] font-bold text-white mt-1.5 truncate">{ord.fullName}</p>
                    <p className="text-[9px] text-gray-500 truncate mt-0.5">{ord.serviceCategory}</p>
                  </div>
                ))}
              </div>

              {/* Manipulation details inputs */}
              <div className="md:col-span-2 space-y-4">
                {selectedOrder ? (
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-4 text-xs">
                    <div className="flex justify-between items-start border-b border-white/5 pb-2">
                      <div>
                        <h4 className="font-bold text-white">{selectedOrder.id}: {selectedOrder.fullName}</h4>
                        <p className="text-[9px] text-gray-500 font-mono mt-0.5">{selectedOrder.email} • {selectedOrder.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-gold-400">{selectedOrder.budget}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Status */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-gray-500 uppercase">Production Status</label>
                        <select
                          value={statusInput}
                          onChange={(e) => setStatusInput(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                        >
                          <option value="Received">Received</option>
                          <option value="Planning">Planning</option>
                          <option value="Editing">Editing</option>
                          <option value="Review">Review</option>
                          <option value="Revision">Revision</option>
                          <option value="Rendering">Rendering</option>
                          <option value="Quality Check">Quality Check</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>

                      {/* Progress scale */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-gray-500 uppercase">
                          <span>Progress Tracker</span>
                          <span className="text-gold-400 font-bold">{progressInput}%</span>
                        </div>
                        <input
                          type="range" min="0" max="100" step="5"
                          value={progressInput} onChange={(e) => setProgressInput(Number(e.target.value))}
                          className="w-full accent-gold-500"
                        />
                      </div>

                      {/* Custom timeline note */}
                      <div className="sm:col-span-2 space-y-1.5">
                        <label className="text-[9px] font-mono text-gray-500 uppercase">Activity Log Note</label>
                        <input
                          type="text" value={adminNote} onChange={(e) => setAdminNote(e.target.value)}
                          placeholder="e.g. Rough assembly edit synchronized. Sound design finalized."
                          className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                        />
                      </div>

                      {/* Work In progress URL link preview */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-gray-500 uppercase flex items-center gap-1">
                          <Upload className="w-3 h-3 text-gold-400" /> WIP Preview Video URL
                        </label>
                        <input
                          type="url" value={previewUrlInput} onChange={(e) => setPreviewUrlInput(e.target.value)}
                          placeholder="e.g. https://youtube.com/embed/..."
                          className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                        />
                      </div>

                      {/* Final release delivery file link */}
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-gray-500 uppercase flex items-center gap-1">
                          <Upload className="w-3 h-3 text-emerald-400" /> Final Master Bundle ZIP URL
                        </label>
                        <input
                          type="url" value={finalFilesInput} onChange={(e) => setFinalFilesInput(e.target.value)}
                          placeholder="e.g. https://drive.google.com/..."
                          className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-gold-400 font-sans"
                        />
                      </div>
                    </div>

                    <button
                      type="button" onClick={handleUpdateOrderStatus}
                      className="w-full py-2 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-lg font-mono tracking-wide text-[10px] uppercase cursor-pointer"
                    >
                      Synchronize Project Milestones
                    </button>
                  </div>
                ) : (
                  <div className="p-8 border border-dashed border-white/5 rounded-xl text-center text-gray-500 font-mono">
                    Select an active order sequence to review metrics and submit updates.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Admin Role management (Right Panel) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Administrators Credentials Panel */}
            <div className="glass-panel rounded-2xl border border-white/5 p-5 space-y-4">
              <h3 className="text-sm font-mono text-white uppercase font-bold flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-gold-400" />
                Team Admin Credentials
              </h3>
              <p className="text-[10px] text-gray-500">Only fsachannel1@gmail.com Owner can grant role authorizations.</p>

              <div className="space-y-2 max-h-[160px] overflow-y-auto">
                {admins.map((adm) => (
                  <div key={adm.email} className="flex justify-between items-center p-2.5 rounded bg-black/40 border border-white/5 text-[10px] text-gray-300 font-sans">
                    <div className="space-y-0.5 truncate max-w-xs text-left">
                      <p className="font-bold text-white truncate">{adm.name}</p>
                      <p className="text-gray-500 font-mono truncate">{adm.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-400 font-mono text-[9px] uppercase">{adm.role}</span>
                      {adm.email !== 'fsachannel1@gmail.com' && (
                        <button
                          onClick={() => handleDeleteAdmin(adm.email)}
                          className="text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add admin credentials form */}
              <form onSubmit={handleCreateAdmin} className="space-y-3 pt-3 border-t border-white/5">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-gray-500 uppercase">Email Address</label>
                  <input
                    type="email" required value={newAdminEmail} onChange={e => setNewAdminEmail(e.target.value)}
                    placeholder="e.g. editor@mfstudio.com"
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-gray-500 uppercase">First Name</label>
                    <input
                      type="text" value={newAdminName} onChange={e => setNewAdminName(e.target.value)}
                      placeholder="Faisal"
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-gray-500 uppercase">Assigned Role</label>
                    <select
                      value={newAdminRole} onChange={e => setNewAdminRole(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:border-gold-400/25 text-white text-[10px] font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Authorize Team Admin</span>
                </button>
              </form>
            </div>

            {/* Coupons Management Panel */}
            <div className="glass-panel rounded-2xl border border-white/5 p-5 space-y-4 text-left">
              <h3 className="text-sm font-mono text-white uppercase font-bold flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-gold-400" />
                Active Promos & Coupons
              </h3>

              <div className="space-y-2 max-h-[140px] overflow-y-auto">
                {coupons.map((cp) => (
                  <div key={cp.code} className="flex justify-between items-center p-2 rounded bg-black/40 border border-white/5 text-[10px] text-gray-300 font-mono">
                    <div className="text-left">
                      <span className="font-bold text-gold-400 uppercase">{cp.code}</span>
                      <span className="text-gray-500 text-[9px] ml-2 font-sans">{cp.description}</span>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold">{cp.discount}% OFF</span>
                  </div>
                ))}
              </div>

              {/* Add Coupon code Form */}
              <form onSubmit={handleCreateCoupon} className="space-y-2 pt-2 border-t border-white/5">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-gray-500 uppercase font-semibold">Coupon Code</label>
                    <input
                      type="text" required value={newCouponCode} onChange={e => setNewCouponCode(e.target.value)}
                      placeholder="e.g. RETENTION40"
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-gray-500 uppercase font-semibold">Discount %</label>
                    <input
                      type="number" required min="1" max="100"
                      value={newCouponDiscount} onChange={e => setNewCouponDiscount(Number(e.target.value))}
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none"
                    />
                  </div>
                </div>
                <input
                  type="text" value={newCouponDesc} onChange={e => setNewCouponDesc(e.target.value)}
                  placeholder="Promo description (optional)"
                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-[10px] text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-lg bg-gold-500 text-black text-[10px] font-mono font-bold uppercase cursor-pointer"
                >
                  Deploy Discount Promo
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
