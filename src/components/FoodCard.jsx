import { motion } from 'framer-motion';
import { Star, Plus } from 'lucide-react';

export default function FoodCard({ item, onAdd }) {
  return (
    <motion.div whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(255,107,0,0.25)' }}
      className="card-hover rounded-2xl overflow-hidden" style={{ background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.07)' }}>
      {/* Image area */}
      <div className="relative h-48 overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="w-full h-full items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #2a1500, #1a0800)', display: item.image ? 'none' : 'flex' }}>
          <span className="text-7xl">{item.emoji}</span>
        </div>
        {item.tag && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full z-10"
            style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)', color: '#121212' }}>
            {item.tag}
          </span>
        )}
        <button onClick={() => onAdd && onAdd(item)}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
          style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)' }}>
          <Plus size={18} color="#121212" strokeWidth={3} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-base text-white mb-1">{item.name}</h3>
        {item.desc && <p className="text-gray-400 text-xs mb-3 leading-relaxed line-clamp-2">{item.desc}</p>}
        <div className="flex items-center justify-between">
          <span className="font-black text-xl gradient-text">₹{item.price}</span>
          <div className="flex items-center gap-1">
            <Star size={13} className="text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 text-sm font-semibold">{item.rating}</span>
            {item.reviews && <span className="text-gray-500 text-xs">({item.reviews})</span>}
          </div>
        </div>
        <button onClick={() => onAdd && onAdd(item)}
          className="mt-3 w-full py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)', color: '#121212' }}>
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
