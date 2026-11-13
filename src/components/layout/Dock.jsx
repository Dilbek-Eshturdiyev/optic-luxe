import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutGrid, Heart, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function Dock() {
  const { pathname } = useLocation();
  const { toggleCart, totalItems } = useCart();

  // Hide on admin routes
  if (pathname.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center mb-6 z-50 pointer-events-none">
      <nav className="glass-dock flex items-center gap-4 sm:gap-6 rounded-full px-7 py-3 pointer-events-auto transition-all">
        {/* Home */}
        <Link to="/" aria-label="Bosh sahifa">
          <motion.div
            whileHover={{ scale: 1.25, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            className="flex flex-col items-center justify-center w-10 h-10"
          >
            <Home
              size={21}
              strokeWidth={1.5}
              className={`transition-colors ${
                pathname === '/' ? 'text-gold-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'text-cream-200/80 hover:text-gold-300'
              }`}
            />
            {pathname === '/' && (
              <motion.span
                layoutId="dock-dot"
                className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_6px_#D4AF37]"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.div>
        </Link>

        {/* Store */}
        <Link to="/shop" aria-label="Do'kon">
          <motion.div
            whileHover={{ scale: 1.25, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            className="flex flex-col items-center justify-center w-10 h-10"
          >
            <LayoutGrid
              size={21}
              strokeWidth={1.5}
              className={`transition-colors ${
                pathname.startsWith('/shop') ? 'text-gold-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]' : 'text-cream-200/80 hover:text-gold-300'
              }`}
            />
            {pathname.startsWith('/shop') && (
              <motion.span
                layoutId="dock-dot"
                className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_6px_#D4AF37]"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.div>
        </Link>

        {/* Profile */}
        <Link to="/profile" aria-label="Profil">
          <motion.div
            whileHover={{ scale: 1.25, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            className="flex flex-col items-center justify-center w-10 h-10"
          >
            <User
              size={21}
              strokeWidth={1.5}
              className={`transition-colors ${
                pathname.startsWith('/profile') || pathname.startsWith('/auth')
                  ? 'text-gold-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]'
                  : 'text-cream-200/80 hover:text-gold-300'
              }`}
            />
            {(pathname.startsWith('/profile') || pathname.startsWith('/auth')) && (
              <motion.span
                layoutId="dock-dot"
                className="mt-1 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_6px_#D4AF37]"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.div>
        </Link>

        {/* Divider */}
        <div className="w-[1px] h-6 bg-white/15" />

        {/* Cart Drawer Trigger */}
        <button
          onClick={toggleCart}
          aria-label="Savat"
          className="relative focus:outline-none"
        >
          <motion.div
            whileHover={{ scale: 1.25, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            className="flex flex-col items-center justify-center w-10 h-10"
          >
            <ShoppingBag size={21} strokeWidth={1.5} className="text-cream-200/80 hover:text-gold-300 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-bold text-brown-950 bg-gold-400 rounded-full italic shadow-[0_0_8px_rgba(212,175,55,0.6)]">
                {totalItems}
              </span>
            )}
          </motion.div>
        </button>
      </nav>
    </div>
  );
}
