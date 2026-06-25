import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="whatsapp-btn" title="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="white">
          <path d="M16 2C8.28 2 2 8.28 2 16c0 2.48.65 4.8 1.78 6.82L2 30l7.35-1.74A13.94 13.94 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.5c-2.24 0-4.34-.6-6.15-1.64l-.44-.26-4.56 1.08 1.1-4.45-.28-.46A11.46 11.46 0 014.5 16C4.5 9.6 9.6 4.5 16 4.5S27.5 9.6 27.5 16 22.4 27.5 16 27.5zm6.3-8.5c-.34-.17-2.02-1-2.33-1.12-.32-.11-.55-.17-.78.17-.23.34-.9 1.12-1.1 1.35-.2.23-.4.26-.73.09-.34-.17-1.43-.53-2.72-1.68-1.01-.9-1.69-2.01-1.89-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.5-.6.17-.2.23-.34.34-.56.11-.23.06-.43-.03-.6-.09-.17-.78-1.88-1.07-2.58-.28-.67-.57-.58-.78-.59h-.66c-.23 0-.6.09-.91.43-.32.34-1.21 1.18-1.21 2.88s1.24 3.34 1.41 3.57c.17.23 2.44 3.72 5.9 5.22.83.36 1.47.57 1.97.73.83.26 1.58.22 2.18.13.66-.1 2.02-.83 2.31-1.63.28-.8.28-1.48.2-1.63-.09-.15-.32-.23-.66-.4z"/>
        </svg>
      </a>
      {/* Sticky Order Button */}
      <div className="sticky-order">
        <Link to="/menu">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center gap-2 shadow-2xl"
            style={{ boxShadow: '0 8px 30px rgba(255,107,0,0.6)' }}>
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">Order Now</span>
          </motion.button>
        </Link>
      </div>
    </>
  );
}
