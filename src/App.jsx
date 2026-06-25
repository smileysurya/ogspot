import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/Login';
import Reviews from './pages/Reviews';
import About from './pages/About';
import Admin from './pages/Admin';

function LoadingScreen({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, []);
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #121212 0%, #1a0800 100%)' }}>
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, type: 'spring' }}>
        <img src="/logo.jpg" alt="OG Spot" className="w-28 h-28 rounded-full object-cover mb-6"
          style={{ border: '4px solid #FFC107', boxShadow: '0 0 60px rgba(255,193,7,0.5)' }} />
      </motion.div>
      <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        className="font-black text-4xl gradient-text mb-2" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>
        THE OG SPOT
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-gray-400 tracking-widest text-sm">
        FRIED CHICKEN
      </motion.p>
      <motion.div initial={{ width: 0 }} animate={{ width: '200px' }} transition={{ delay: 0.7, duration: 1.2 }}
        className="h-1 rounded-full mt-8" style={{ background: 'linear-gradient(90deg, #FF6B00, #FFC107)' }} />
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="text-gray-500 text-sm mt-4">
        Crispy. Juicy. Unforgettable. 🔥
      </motion.p>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  return (
    <Router>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>
      {!loading && (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <BottomNav />
          <FloatingButtons />
        </>
      )}
    </Router>
  );
}
