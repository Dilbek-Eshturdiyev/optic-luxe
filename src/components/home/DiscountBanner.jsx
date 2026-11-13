import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function DiscountBanner() {
  return (
    <section className="my-16 mx-4 md:mx-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-brown-950 text-cream-50 py-12 md:py-16 rounded-2xl overflow-hidden"
      >
        {/* Decorative borders */}
        <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold-500/20 rounded-xl pointer-events-none" />
        <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-gold-400/30 rounded-tl-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-gold-400/30 rounded-br-2xl pointer-events-none" />

        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl text-gold-400 font-light"
          >
            30% CHEGIRMA
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="mt-4 text-cream-300 text-lg tracking-wide"
          >
            Birinchi xaridingizda
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-6"
          >
            <span className="inline-block bg-brown-800 text-cream-100 px-4 py-2 rounded-lg text-sm tracking-widest font-medium">
              Promo kod: LUXE30
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55 }}
            className="mt-8"
          >
            <Link
              to="/shop"
              className="inline-block rounded-full bg-cream-50 text-brown-950 px-8 py-3 font-medium hover:bg-gold-400 transition-colors duration-300"
            >
              Xarid qilish
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
