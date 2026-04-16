import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Bot, ChevronRight, LayoutDashboard, Link2Off, ShieldCheck, ShoppingCart, Star } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-yellow selection:text-black">
      
      {/* 1. Public Navigation Bar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b-2 border-gray-200 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-extrabold text-2xl text-action-black flex items-center tracking-tight cursor-pointer" onClick={() => scrollToSection('hero')}>
            Pharmacy<span className="font-normal border-2 border-action-black ml-1 px-1.5 rounded bg-brand-yellow text-action-black text-sm relative -top-1">PRO</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('features')} className="font-bold text-gray-500 hover:text-action-black transition">Features</button>
            <button onClick={() => scrollToSection('testimonials')} className="font-bold text-gray-500 hover:text-action-black transition">Testimonials</button>
          </div>
          
          <div className="flex space-x-4 items-center">
            <button onClick={() => navigate('/shop')} className="flex items-center bg-action-black text-white px-6 py-2.5 rounded border-2 border-action-black font-bold hover:bg-gray-800 transition shadow-[4px_4px_0px_#FFD101] hover:translate-y-px hover:shadow-[2px_2px_0px_#FFD101]">
              Enter Store <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="bg-brand-yellow rounded-[40px] px-8 py-20 md:py-32 text-center relative overflow-hidden border-4 border-action-black shadow-[12px_12px_0px_#000000]">
          
          {/* Animated Background Blob */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[50%] -left-[20%] w-[800px] h-[800px] bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none"
          />

          <div className="relative z-10 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-block py-1.5 px-4 mb-6 bg-white border-2 border-action-black rounded-full text-sm font-extrabold tracking-widest uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                🚀 The Future of Retail Pharmacy
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-action-black leading-[1.1] mb-8"
            >
              India's Most Advanced <br className="hidden md:block" />
              <span className="text-white underline decoration-action-black decoration-8 underline-offset-8">Pharmacy Platform</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-action-black font-semibold mb-10 max-w-3xl mx-auto opacity-90"
            >
              Empower your pharmacy with AI-driven inventory prediction, flawless point-of-sale mechanics, and robust offline capabilities.
            </motion.p>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
               className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
               <button onClick={() => navigate('/shop')} className="bg-white text-action-black px-8 py-4 rounded-xl font-black text-lg border-4 border-action-black hover:bg-gray-50 transition shadow-[6px_6px_0px_rgba(0,0,0,1)] focus:translate-y-1 focus:shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center">
                 Explore Patient Store <Activity className="w-5 h-5 ml-2" />
               </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-action-black mb-4">Everything You Need. <br/>Nothing You Don't.</h2>
          <p className="text-xl text-gray-500 font-medium">Built from the ground up for maximum speed and simplicity.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "AI Pharmacy Copilot", desc: "A smart assistant floating on your screen ready to answer queries regarding drug stock and usage immediately.", icon: Bot },
            { title: "Lightning Fast POS", desc: "A smart Point of Sale system with dynamic carts that recalculate taxes instantly without lag.", icon: ShoppingCart },
            { title: "Offline Resilience", desc: "Monitors network drops and smoothly switches modes. Never stop selling just because your internet went down.", icon: Link2Off },
            { title: "Live Analytics Engine", desc: "Beautiful, interactive charts mapping your top-selling variants and overall revenue trajectories.", icon: LayoutDashboard },
            { title: "Inventory Forecasting", desc: "Labels items dynamically as High, Medium, or Low demand, helping you restock seamlessly.", icon: Activity },
            { title: "Role-Based Security", desc: "Easily segment staff interfaces so pharmacists, cashiers, and admins only see what they need to.", icon: ShieldCheck },
          ].map((feature, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="bg-white p-8 rounded-3xl border-2 border-gray-200 hover:border-brand-yellow hover:shadow-[8px_8px_0px_#FFD101] transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border-2 border-gray-200 flex items-center justify-center mb-6 group-hover:bg-brand-yellow group-hover:border-action-black transition-colors">
                <feature.icon className="w-7 h-7 text-action-black" />
              </div>
              <h3 className="text-2xl font-extrabold text-action-black mb-3">{feature.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section id="testimonials" className="py-24 bg-action-black px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Trusted by Pharmacists Nationwide</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rahul S.", role: "Pharmacy Owner", quote: "The AI Copilot has drastically reduced our lookup times. Truly a game changer." },
              { name: "Priya M.", role: "Head Pharmacist", quote: "Offline mode means we didn't lose a single sale during yesterday's broadband outage. Incredible reliability." },
              { name: "Vikram K.", role: "Retail Manager", quote: "Beautiful UI. My staff learned the Point of Sale system in under 10 minutes without any formal training." }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border-b-8 border-brand-yellow">
                <div className="flex text-brand-yellow mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-lg font-bold text-gray-800 mb-6 font-serif italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-black text-action-black">{testimonial.name}</p>
                  <p className="text-sm font-bold uppercase text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="bg-white border-t-2 border-gray-200 py-12 px-6 text-center">
        <p className="text-gray-500 font-bold mb-4">© 2026 PharmacyPro Clone. Built for Modern Healthcare.</p>
        <p className="text-action-black font-extrabold text-xl">
          Pharmacy<span className="font-normal border-2 border-action-black ml-1 px-1.5 rounded bg-brand-yellow text-action-black text-sm relative -top-1">PRO</span>
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
