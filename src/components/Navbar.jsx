import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, MapPin, Phone } from 'lucide-react';

export default function Navbar({ cartCount = 0 }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/login', label: 'Login' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark" style={{ borderBottom: '1px solid rgba(255,193,7,0.2)' }}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="OG Spot" className="w-12 h-12 rounded-full object-cover" style={{ border: '2px solid #FFC107' }} />
          <div>
            <p className="font-black text-lg leading-none gradient-text" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>THE OG SPOT</p>
            <p className="text-xs text-gray-400 tracking-widest">FRIED CHICKEN</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={`font-semibold text-sm tracking-wide transition-colors hover:text-yellow-400 ${location.pathname === l.to ? 'text-yellow-400' : 'text-gray-300'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/menu" className="hidden md:flex btn-primary py-2 px-5 text-sm">Order Now</Link>
          <button className="relative p-2">
            <ShoppingCart size={22} className="text-yellow-400" />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>}
          </button>
          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden" style={{ background: 'rgba(18,18,18,0.98)', borderTop: '1px solid rgba(255,193,7,0.15)' }}>
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map(l => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                  className={`font-semibold py-2 border-b border-white/5 ${location.pathname === l.to ? 'text-yellow-400' : 'text-gray-300'}`}>
                  {l.label}
                </Link>
              ))}
              <Link to="/menu" onClick={() => setOpen(false)} className="btn-primary text-center mt-2">🍗 Order Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
