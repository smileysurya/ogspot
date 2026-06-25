import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Star, MapPin, Phone, ChevronLeft, ChevronRight, Flame, Clock, Heart, Zap } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { bestSellers, reviews, branches } from '../data/menuData';

function Particle({ style }) {
  return <div className="particle" style={style} />;
}

function CountdownTimer() {
  const [time, setTime] = useState({ h: 5, m: 42, s: 17 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-2 justify-center">
      {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="glass rounded-xl px-4 py-2 text-2xl font-black text-yellow-400 min-w-[56px] text-center" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>{v}</span>
          {i < 2 && <span className="text-yellow-400 text-2xl font-black">:</span>}
        </span>
      ))}
    </div>
  );
}

function ReviewCarousel() {
  const [idx, setIdx] = useState(0);
  const visible = 1;
  const prev = () => setIdx(i => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIdx(i => (i + 1) % reviews.length);
  const r = reviews[idx];
  return (
    <div className="relative">
      <motion.div key={idx} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
        className="glass rounded-3xl p-8 max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black mx-auto mb-4 text-white"
          style={{ background: r.color }}>
          {r.initials}
        </div>
        <div className="flex justify-center gap-1 mb-3">
          {Array(5).fill(0).map((_, i) => <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />)}
        </div>
        <p className="text-gray-200 text-lg leading-relaxed mb-4 italic">"{r.text}"</p>
        <p className="font-bold text-yellow-400">{r.name}</p>
        <p className="text-gray-500 text-sm">Verified Customer ✓</p>
      </motion.div>
      <div className="flex justify-center gap-4 mt-6">
        <button onClick={prev} className="glass p-3 rounded-full hover:bg-yellow-400/10 transition-colors"><ChevronLeft size={20} className="text-yellow-400" /></button>
        <div className="flex gap-2 items-center">
          {reviews.map((_, i) => <div key={i} className="w-2 h-2 rounded-full transition-all" style={{ background: i === idx ? '#FFC107' : 'rgba(255,255,255,0.2)' }} />)}
        </div>
        <button onClick={next} className="glass p-3 rounded-full hover:bg-yellow-400/10 transition-colors"><ChevronRight size={20} className="text-yellow-400" /></button>
      </div>
    </div>
  );
}

function AnimSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}>
      {children}
    </motion.div>
  );
}

const features = [
  { icon: Flame, label: 'Freshly Made', desc: 'Every order prepared fresh to order. Zero pre-made batches.', color: '#FF6B00' },
  { icon: '🍗', label: 'Premium Chicken', desc: 'Only the finest quality chicken from trusted suppliers.', color: '#FFC107' },
  { icon: Zap, label: 'Fast Service', desc: 'Hot food in your hands in under 10 minutes. Guaranteed.', color: '#E53935' },
  { icon: Heart, label: 'Loved By Thousands', desc: '50,000+ happy customers and growing every day.', color: '#E91E63' },
];

export default function Home() {
  const particles = Array(12).fill(0).map((_, i) => ({
    width: `${8 + Math.random() * 12}px`,
    height: `${8 + Math.random() * 12}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 4}s`,
    animationDuration: `${3 + Math.random() * 3}s`,
    opacity: 0.4 + Math.random() * 0.4,
  }));

  return (
    <div>
      {/* HERO */}
      <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((s, i) => <Particle key={i} style={s} />)}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(255,107,0,0.12) 0%, transparent 60%)' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-semibold text-yellow-400 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Now Open — Mettupukkam & Thuraipakkam, OMR
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="section-title text-white mb-4" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
              Chennai's Most<br /><span className="gradient-text">Addictive Fried</span><br />Chicken 🔥
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-gray-300 text-xl mb-8 font-medium">
              Crispy. Juicy. <span className="text-yellow-400 font-bold">Unforgettable.</span>
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-wrap gap-4">
              <Link to="/menu"><button className="btn-primary text-lg px-8 py-4">🍗 Order Now</button></Link>
              <Link to="/menu"><button className="btn-outline text-lg px-8 py-4">View Menu</button></Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex gap-8 mt-10">
              {[['50K+', 'Happy Customers'], ['4.9★', 'Rating'], ['2 Branches', 'Chennai']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-black text-2xl gradient-text">{v}</p>
                  <p className="text-gray-400 text-sm">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="flex justify-center relative">
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 rounded-3xl" style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.3) 0%, transparent 70%)', filter: 'blur(30px)' }} />
              <motion.img src="/logo.jpg" alt="OG Spot Logo" animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-3xl w-full object-cover shadow-2xl" style={{ border: '3px solid rgba(255,193,7,0.3)' }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* WEEKLY OFFER */}
      <AnimSection>
        <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a0500, #0d0000)' }}>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(229,57,53,0.1) 0%, transparent 70%)' }} />
          <div className="max-w-5xl mx-auto px-4 relative z-10">
            <div className="rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(229,57,53,0.15), rgba(255,107,0,0.1))', border: '1px solid rgba(229,57,53,0.3)' }}>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-10 flex flex-col justify-center">
                  <span className="text-yellow-400 font-bold text-sm tracking-widest uppercase mb-3 flex items-center gap-2">
                    <Flame size={16} className="text-orange-500" /> Weekly Special
                  </span>
                  <h2 className="section-title text-white mb-2" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1 }}>
                    BUY 1<br /><span className="gradient-text">GET 1</span>
                  </h2>
                  <p className="text-gray-300 text-xl mb-2">Chicken Burger Combo</p>
                  <p className="font-black text-5xl gradient-text mb-6" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>₹99</p>
                  <p className="text-gray-400 text-sm mb-4">⏰ Offer ends in:</p>
                  <CountdownTimer />
                  <button className="btn-primary mt-6 self-start text-lg px-8 py-4 animate-pulse-glow">🔥 Claim Offer Now</button>
                </div>
                <div className="relative overflow-hidden min-h-64">
                  <img src="/banner.jpg" alt="Buy 1 Get 1" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(26,5,0,0.6) 0%, transparent 50%)' }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimSection>

      {/* BEST SELLERS */}
      <AnimSection>
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">⭐ Fan Favourites</span>
              <h2 className="section-title text-white mt-2">Best Sellers</h2>
              <p className="text-gray-400 mt-3">The dishes Chennai can't stop ordering</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {bestSellers.map((item, i) => (
                <AnimSection key={item.id} delay={i * 0.1}>
                  <FoodCard item={item} />
                </AnimSection>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/menu"><button className="btn-outline">View Full Menu →</button></Link>
            </div>
          </div>
        </section>
      </AnimSection>

      {/* WHY US */}
      <AnimSection>
        <section className="py-20 px-4" style={{ background: '#161616' }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">❤️ Why We're Different</span>
              <h2 className="section-title text-white mt-2">Why Customers Love Us</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <motion.div key={f.label} whileHover={{ y: -6, boxShadow: `0 20px 50px ${f.color}33` }}
                  className="glass rounded-2xl p-6 text-center transition-all">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                    style={{ background: `${f.color}20`, border: `1px solid ${f.color}40` }}>
                    {typeof f.icon === 'string' ? f.icon : <f.icon size={28} style={{ color: f.color }} />}
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">{f.label}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimSection>

      {/* REVIEWS */}
      <AnimSection>
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">💬 Real Customers</span>
              <h2 className="section-title text-white mt-2">What People Are Saying</h2>
            </div>
            <ReviewCarousel />
          </div>
        </section>
      </AnimSection>

      {/* INSTAGRAM */}
      <AnimSection>
        <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e, #121212)' }}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF, #515BD4)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </div>
            <h2 className="section-title text-white mb-4">Join Our Community</h2>
            <p className="text-gray-300 text-xl mb-2">Follow us for daily deals, behind-the-scenes & more</p>
            <p className="font-black text-5xl gradient-text mb-6" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>50K+ Followers!</p>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <button className="btn-primary text-lg px-10 py-4" style={{ background: 'linear-gradient(135deg, #F58529, #DD2A7B)' }}>
                📸 Follow @theogspot
              </button>
            </a>
          </div>
        </section>
      </AnimSection>

      {/* BRANCHES */}
      <AnimSection>
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">📍 Find Us</span>
              <h2 className="section-title text-white mt-2">Our Locations</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {branches.map((b, i) => (
                <motion.div key={b.id} whileHover={{ y: -6 }}
                  className="glass rounded-2xl p-6" style={{ border: '1px solid rgba(255,193,7,0.15)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)' }}>
                      <MapPin size={22} color="#121212" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{b.name}</h3>
                      <span className="text-green-400 text-xs font-semibold">● Open Now</span>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-2 flex items-start gap-2"><MapPin size={14} className="text-yellow-400 mt-0.5 flex-shrink-0" />{b.address}</p>
                  <p className="text-gray-300 text-sm mb-2 flex items-center gap-2"><Phone size={14} className="text-yellow-400" />{b.phone}</p>
                  <p className="text-gray-300 text-sm mb-4 flex items-center gap-2"><Clock size={14} className="text-yellow-400" />{b.timing}</p>
                  <a href={b.mapUrl} target="_blank" rel="noopener noreferrer">
                    <button className="btn-outline w-full text-sm py-2.5">View on Map 🗺️</button>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimSection>

      {/* FOOTER */}
      <footer className="py-10 px-4" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,193,7,0.1)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.jpg" alt="OG Spot" className="w-12 h-12 rounded-full object-cover" style={{ border: '2px solid #FFC107' }} />
                <div>
                  <p className="font-black gradient-text" style={{ fontFamily: 'Black Han Sans' }}>THE OG SPOT</p>
                  <p className="text-xs text-gray-500">FRIED CHICKEN</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Chennai's most addictive fried chicken. Crispy. Juicy. Unforgettable.</p>
            </div>
            <div>
              <h4 className="font-bold text-yellow-400 mb-3">Quick Links</h4>
              {['Home', 'Menu', 'About', 'Reviews', 'Admin'].map(l => (
                <Link key={l} to={l === 'Home' ? '/' : `/${l.toLowerCase()}`} className="block text-gray-400 text-sm py-1 hover:text-yellow-400 transition-colors">{l}</Link>
              ))}
            </div>
            <div>
              <h4 className="font-bold text-yellow-400 mb-3">Contact Us</h4>
              <p className="text-gray-400 text-sm mb-1">📞 +91 98765 43210</p>
              <p className="text-gray-400 text-sm mb-1">📧 hello@theogspot.in</p>
              <p className="text-gray-400 text-sm">📍 Chennai, Tamil Nadu</p>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 text-center">
            <p className="text-gray-600 text-sm">© 2024 The OG Spot Fried Chicken. All rights reserved. Made with ❤️ in Chennai.</p>
          </div>
        </div>
      </footer>
      <div className="h-16 md:h-0" />
    </div>
  );
}
