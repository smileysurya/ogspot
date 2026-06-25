import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { menuCategories } from '../data/menuData';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const catRef = useRef(null);

  const allItems = menuCategories.flatMap(c => c.items.map(i => ({ ...i, category: c.id })));

  const filtered = allItems.filter(item => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || (item.desc && item.desc.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const displayCategories = activeCategory === 'all'
    ? menuCategories
    : menuCategories.filter(c => c.id === activeCategory);

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
    setToast(`${item.name} added to cart! 🛒`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="min-h-screen pt-20 pb-24">
      {/* Header */}
      <div className="py-12 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a0800 0%, #121212 100%)' }}>
        <span className="text-yellow-400 text-sm font-bold tracking-widest uppercase">🍗 Full Menu</span>
        <h1 className="section-title text-white mt-2">Everything We Serve</h1>
        <p className="text-gray-400 mt-2">Freshly made, always crispy</p>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="relative max-w-xl mx-auto">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..."
            className="pl-11 pr-4" style={{ borderRadius: '50px', fontSize: '0.95rem' }} />
          {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"><X size={16} /></button>}
        </div>
      </div>

      {/* Sticky category tabs */}
      <div className="sticky top-16 z-40 py-4 px-4 mt-4" style={{ background: 'rgba(18,18,18,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div ref={catRef} className="max-w-7xl mx-auto flex gap-3 overflow-x-auto pb-1 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
          <button onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-5 py-2 rounded-full font-semibold text-sm transition-all ${activeCategory === 'all' ? 'text-black' : 'glass text-gray-300 hover:text-yellow-400'}`}
            style={activeCategory === 'all' ? { background: 'linear-gradient(135deg, #FF6B00, #FFC107)' } : {}}>
            All Items
          </button>
          {menuCategories.map(c => (
            <button key={c.id} onClick={() => setActiveCategory(c.id)}
              className={`flex-shrink-0 px-5 py-2 rounded-full font-semibold text-sm transition-all whitespace-nowrap ${activeCategory === c.id ? 'text-black' : 'glass text-gray-300 hover:text-yellow-400'}`}
              style={activeCategory === c.id ? { background: 'linear-gradient(135deg, #FF6B00, #FFC107)' } : {}}>
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu items */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        {search ? (
          <div>
            <p className="text-gray-400 mb-6">{filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map(item => <FoodCard key={item.id} item={item} onAdd={addToCart} />)}
            </div>
          </div>
        ) : (
          displayCategories.map(cat => (
            <div key={cat.id} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{cat.emoji}</span>
                <h2 className="font-black text-2xl text-white" style={{ fontFamily: 'Black Han Sans, Impact, sans-serif' }}>{cat.name}</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {cat.items.map(item => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                    <FoodCard item={item} onAdd={addToCart} />
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-gray-400 text-xl">No items found for "{search}"</p>
            <button onClick={() => setSearch('')} className="btn-outline mt-4">Clear Search</button>
          </div>
        )}
      </div>

      {/* Cart count bar */}
      {cart.length > 0 && (
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }}
          className="fixed bottom-16 md:bottom-6 left-4 right-4 max-w-lg mx-auto rounded-2xl p-4 flex items-center justify-between z-50"
          style={{ background: 'linear-gradient(135deg, #FF6B00, #FFC107)', color: '#121212', boxShadow: '0 8px 40px rgba(255,107,0,0.6)' }}>
          <div>
            <p className="font-black text-lg">{cart.length} item{cart.length !== 1 ? 's' : ''} in cart</p>
            <p className="text-sm font-semibold opacity-80">₹{cart.reduce((a, i) => a + i.price, 0)} total</p>
          </div>
          <button className="bg-black/20 rounded-xl px-5 py-2.5 font-bold text-black">View Cart →</button>
        </motion.div>
      )}

      {/* Toast */}
      {toast && (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="fixed bottom-24 md:bottom-16 left-1/2 -translate-x-1/2 glass rounded-2xl px-6 py-3 text-sm font-semibold text-white z-50 whitespace-nowrap"
          style={{ border: '1px solid rgba(255,193,7,0.3)' }}>
          {toast}
        </motion.div>
      )}
    </div>
  );
}
