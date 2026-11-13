import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/shop', label: "Do'kon" },
  { to: '/about', label: 'Haqimizda' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 relative">
          {/* Left navigation links */}
          <div className="flex items-center gap-6">
            <button
              className="lg:hidden text-brown-800 hover:text-brown-950 transition p-2"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>

            <ul className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs uppercase tracking-[0.2em] font-light text-brown-800 hover:text-brown-950 italic transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Center brand logo */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group"
          >
            <h1 className="font-display font-medium text-2xl md:text-3xl tracking-[0.3em] text-brown-950 group-hover:text-brown-800 transition-colors select-none italic">
              OPTIC LUXE
            </h1>
            <span className="text-[8px] tracking-[0.45em] text-gold-600 uppercase font-light italic -mt-0.5">
              Haute Lunetterie
            </span>
          </Link>

          {/* Right action icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/shop"
              className="text-brown-700 hover:text-brown-950 transition-colors p-2"
              aria-label="Qidirish va katalog"
            >
              <Search size={19} strokeWidth={1.5} />
            </Link>

            <Link
              to={user ? '/profile' : '/auth'}
              className="text-brown-700 hover:text-brown-950 transition-colors p-2"
              aria-label="Profil"
            >
              <User size={19} strokeWidth={1.5} />
            </Link>

            <button
              onClick={toggleCart}
              className="relative text-brown-700 hover:text-brown-950 transition-colors p-2 cursor-pointer"
              aria-label="Savat"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 flex items-center justify-center min-w-4 h-4 px-1 text-[9px] font-medium text-cream-50 bg-brown-950 rounded-full italic shadow">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-brown-200/60 bg-cream-50/95 backdrop-blur-md"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 px-3 rounded-xl text-brown-800 hover:bg-cream-200/70 font-light text-sm italic transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
