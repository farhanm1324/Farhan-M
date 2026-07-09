import { motion } from 'motion/react';
import { ShieldCheck, Zap, RefreshCcw, Smile, CreditCard, Headphones, Lightbulb, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Award className="w-5 h-5 text-gold-400" />,
      title: "Professional Quality",
      desc: "Every frame and line of code undergoes professional curation to meet ultra-luxury market standards."
    },
    {
      icon: <Zap className="w-5 h-5 text-blue-400" />,
      title: "Fast Delivery",
      desc: "Streamlined pipelines ensure rapid turnaround times without sacrificing precision or performance."
    },
    {
      icon: <RefreshCcw className="w-5 h-5 text-purple-400" />,
      title: "Unlimited Revisions",
      desc: "We align with your vision. Enjoy unlimited adjustments according to your package."
    },
    {
      icon: <Smile className="w-5 h-5 text-emerald-400" />,
      title: "100% Client Satisfaction",
      desc: "A stellar reputation backed by continuous support, communication, and visual excellence."
    },
    {
      icon: <CreditCard className="w-5 h-5 text-cyan-400" />,
      title: "Secure Payments",
      desc: "Safe and transparent invoicing supporting Stripe, PayPal, UPI, and bank wire transfers."
    },
    {
      icon: <Headphones className="w-5 h-5 text-rose-400" />,
      title: "Premium Support",
      desc: "24/7 dedicated client managers on Telegram and Slack to handle immediate project tasks."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-400" />,
      title: "Modern Creative Ideas",
      desc: "Innovative storytelling layouts inspired by the world's most outstanding design companies."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
      title: "Experienced Editor",
      desc: "Hand-edited sequences supervised by veteran creative directors to secure maximal organic CTR."
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black/40 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Value Proposition</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Why High-End Brands Partner With MF Studio
          </h2>
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base leading-relaxed">
            We don't just deliver files; we establish creative assets that immediately foster conversion, prestige, and market leadership.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-5 rounded-2xl bg-luxury-slate/20 border border-white/5 hover:border-gold-400/10 transition-all duration-300 flex flex-col justify-between group cursor-default"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-gold-500/10 group-hover:border-gold-400/20 transition-all duration-300">
                  {point.icon}
                </div>
                <h3 className="font-display font-semibold text-white group-hover:text-gold-400 transition-colors duration-200 text-sm">
                  {point.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                  {point.desc}
                </p>
              </div>
              <div className="w-6 h-0.5 bg-white/5 group-hover:bg-gold-400/30 transition-colors duration-300 mt-5" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
