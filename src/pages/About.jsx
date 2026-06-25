import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Target, Heart, Flame } from 'lucide-react';
import { branches } from '../data/menuData';

const timeline = [
  { year: '2022', title: 'The Beginning', desc: 'Started as a small street stall on OMR with just 3 menu items and a big dream of great fried chicken.' },
  { year: '2023', title: 'First Branch', desc: 'Opened our first permanent spot at AKDR Tower, Mettupukkam, OMR — and queues started forming every evening.' },
  { year: '2023', title: 'Going Viral', desc: 'Our Crispy Chicken Burger went viral. Word spread fast across the OMR corridor.' },
  { year: '2024', title: 'Thuraipakkam Branch', desc: 'Opened our second branch at Thuraipakkam Bus Stand to serve even more of Chennai.' },
  { year: '2025', title: '50K Milestone', desc: 'Reached 50,000 followers on Instagram and 100,000+ orders served. OMR chose us!' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-24">
      {/* Hero */}
      <section className="py-20 px-4 text-center relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #1a0800 0%, #121212 100%)' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,107,0,0.1) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.img src="/logo.jpg" alt="OG Spot" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 rounded-full object-cover mx-auto mb-6" style={{ border: '4px solid #FFC107', boxShadow: '0 0 50px rgba(255,193,7,0.4)' }} />
          <h1 className="section-title text-white">Our Story</h1>
          <p className="text-gray-300 text-xl mt-4 leading-relaxed">
            From a humble street stall to Chennai's most loved fried chicken brand — this is the story of The OG Spot.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, color: '#FF6B00', title: 'Our Mission', desc: 'To serve the freshest, crispiest, most flavourful fried chicken in Chennai — every single order, every single time.' },
            { icon: Heart, color: '#E53935', title: 'Our Values', desc: 'Quality. Freshness. Affordability. We believe great food should be accessible to everyone in Chennai.' },
            { icon: Flame, color: '#FFC107', title: 'Our Promise', desc: 'Every piece is freshly prepared when you order. No pre-made batches. No compromise on taste.' },
          ].map(({ icon: Icon, color, title, desc }) => (
            <motion.div key={title} whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 text-center" style={{ border: `1px solid ${color}30` }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}20` }}>
                <Icon size={26} style={{ color }} />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4" style={{ background: '#161616' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">📅 Our Journey</span>
            <h2 className="section-title text-white mt-2">How We Got Here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg, #FF6B00, #FFC107)' }} />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div key={item.year} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 font-black text-sm relative z-10"
                    style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)', color: '#121212' }}>
                    {item.year}
                  </div>
                  <div className="glass rounded-2xl p-5 flex-1">
                    <h3 className="font-bold text-white text-lg mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">📍 Where To Find Us</span>
            <h2 className="section-title text-white mt-2">Our Locations</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {branches.map(b => (
              <motion.div key={b.id} whileHover={{ y: -6 }}
                className="glass-dark rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,193,7,0.15)' }}>
                {/* Map placeholder */}
                <div className="h-48 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
                  <div className="text-center">
                    <MapPin size={40} className="text-yellow-400 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">Interactive map coming soon</p>
                  </div>
                  <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-10">
                    {Array(48).fill(0).map((_, i) => <div key={i} className="border border-yellow-400/30" />)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white text-xl mb-4">{b.name}</h3>
                  <div className="space-y-2">
                    <p className="text-gray-300 text-sm flex items-start gap-2"><MapPin size={14} className="text-yellow-400 mt-0.5 flex-shrink-0" />{b.address}</p>
                    <p className="text-gray-300 text-sm flex items-center gap-2"><Phone size={14} className="text-yellow-400" />{b.phone}</p>
                    <p className="text-gray-300 text-sm flex items-center gap-2"><Clock size={14} className="text-yellow-400" />{b.timing}</p>
                  </div>
                  <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="block mt-4">
                    <button className="btn-outline w-full text-sm">📍 Get Directions</button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
