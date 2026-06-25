import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, ThumbsUp } from 'lucide-react';
import { reviews } from '../data/menuData';

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(s => (
        <button key={s} type="button" onClick={() => onChange(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}>
          <Star size={28} className={`transition-colors ${s <= (hover || value) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
        </button>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [rating, setRating] = useState(0);
  const [form, setForm] = useState({ name: '', review: '' });
  const [submitted, setSubmitted] = useState(false);
  const [localReviews, setLocalReviews] = useState(reviews);

  const allRatings = localReviews.reduce((a, r) => a + r.rating, 0) / localReviews.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || !form.name || !form.review) return;
    const initials = form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const colors = ['#FF6B00', '#FFC107', '#E53935', '#4CAF50', '#9C27B0', '#2196F3'];
    setLocalReviews(prev => [{
      id: Date.now(), name: form.name, rating, text: form.review,
      initials, color: colors[Math.floor(Math.random() * colors.length)]
    }, ...prev]);
    setForm({ name: '', review: '' }); setRating(0); setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-20 pb-24">
      <div className="py-12 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a0800 0%, #121212 100%)' }}>
        <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">⭐ Real Feedback</span>
        <h1 className="section-title text-white mt-2">Customer Reviews</h1>
        <div className="flex items-center justify-center gap-4 mt-4">
          <span className="font-black text-5xl gradient-text">{allRatings.toFixed(1)}</span>
          <div>
            <div className="flex gap-1">{[1,2,3,4,5].map(s => <Star key={s} size={20} className="text-yellow-400 fill-yellow-400" />)}</div>
            <p className="text-gray-400 text-sm mt-1">{localReviews.length} reviews</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-10 grid lg:grid-cols-3 gap-8">
        {/* Add Review */}
        <div className="lg:col-span-1">
          <div className="glass-dark rounded-3xl p-6 sticky top-24">
            <h2 className="font-bold text-xl text-white mb-6">✍️ Write a Review</h2>
            {submitted && (
              <div className="rounded-2xl p-4 mb-4 text-center" style={{ background: 'rgba(76,175,80,0.15)', border: '1px solid rgba(76,175,80,0.3)' }}>
                <p className="text-green-400 font-bold">✅ Review submitted!</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Rating *</label>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" required />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Review *</label>
                <textarea value={form.review} onChange={e => setForm({ ...form, review: e.target.value })} placeholder="Share your experience..." rows={4} style={{ resize: 'none' }} required />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={16} /> Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* Reviews list */}
        <div className="lg:col-span-2 space-y-4">
          {localReviews.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-white flex-shrink-0" style={{ background: r.color }}>
                  {r.initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold text-white">{r.name}</p>
                    <span className="text-gray-500 text-xs">Verified ✓</span>
                  </div>
                  <div className="flex gap-0.5 mb-3">
                    {Array(r.rating).fill(0).map((_, s) => <Star key={s} size={14} className="text-yellow-400 fill-yellow-400" />)}
                    {Array(5 - r.rating).fill(0).map((_, s) => <Star key={s} size={14} className="text-gray-600" />)}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">"{r.text}"</p>
                  <button className="flex items-center gap-1.5 text-gray-500 text-xs mt-3 hover:text-yellow-400 transition-colors">
                    <ThumbsUp size={12} /> Helpful
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
