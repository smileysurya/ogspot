import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); setTimeout(() => setSuccess(false), 2000); }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated BG */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(255,107,0,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(229,57,53,0.06) 0%, transparent 60%)' }} />
      {Array(8).fill(0).map((_, i) => (
        <div key={i} className="particle absolute" style={{
          width: `${10 + Math.random() * 15}px`, height: `${10 + Math.random() * 15}px`,
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          animationDelay: `${i * 0.5}s`, opacity: 0.3
        }} />
      ))}

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10">
        <div className="glass-dark rounded-3xl p-8">
          <div className="text-center mb-8">
            <img src="/logo.jpg" alt="OG Spot" className="w-20 h-20 rounded-full object-cover mx-auto mb-4" style={{ border: '3px solid #FFC107' }} />
            <h1 className="section-title text-white text-3xl">
              {mode === 'login' ? 'Welcome Back' : mode === 'register' ? 'Join OG Spot' : 'Reset Password'}
            </h1>
            <p className="text-gray-400 mt-1">
              {mode === 'login' ? 'Sign in to your account' : mode === 'register' ? 'Create your free account' : 'Reset your password'}
            </p>
          </div>

          {/* Mode tabs */}
          <div className="flex mb-8 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold capitalize transition-all"
                style={mode === m ? { background: 'linear-gradient(135deg, #FF6B00, #FFC107)', color: '#121212' } : { color: '#999' }}>
                {m === 'login' ? '🔑 Login' : '🆕 Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="pl-10" required />
              </div>
            )}
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email Address" className="pl-10" required />
            </div>
            {mode === 'register' && (
              <div className="relative">
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone Number" className="pl-10" />
              </div>
            )}
            {mode !== 'forgot' && (
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Password" className="pl-10 pr-12" required />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" onClick={() => setMode('forgot')} className="text-yellow-400 text-sm hover:underline">Forgot Password?</button>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-4 text-base mt-2 flex items-center justify-center gap-2">
              {loading ? (
                <><div className="w-5 h-5 rounded-full border-2 border-black/30 border-t-black animate-spin" /> Processing...</>
              ) : success ? '✅ Success!' : mode === 'login' ? '🔑 Sign In' : mode === 'register' ? '🚀 Create Account' : '📧 Send Reset Link'}
            </button>
          </form>

          {mode !== 'forgot' && (
            <>
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
                <span className="text-gray-500 text-sm">or continue with</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
              </div>
              <button className="glass w-full py-3 rounded-xl flex items-center justify-center gap-3 font-semibold text-white hover:bg-white/10 transition-colors">
                <span className="text-blue-400 font-bold">G</span> Continue with Google
              </button>
            </>
          )}

          {mode === 'forgot' && (
            <button onClick={() => setMode('login')} className="text-yellow-400 text-sm mt-4 w-full text-center hover:underline">← Back to Login</button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
