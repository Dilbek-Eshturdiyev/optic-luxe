import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Sparkles, Award, ShieldCheck, Eye, ArrowRight } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 180]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0.2]);
  const scaleImage = useTransform(scrollY, [0, 600], [1, 1.1]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center flex-col overflow-hidden">
      {/* Background with luxury parallax */}
      <motion.div style={{ y: yBg, scale: scaleImage }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1600&q=85"
          alt="OPTIC LUXE Luxury Eyewear Concept"
          className="w-full h-full object-cover object-center filter brightness-[0.6] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown-950/80 via-brown-950/50 to-cream-50" />
      </motion.div>

      {/* Main Luxury Hero Content */}
      <motion.div
        style={{ opacity: opacityText }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-6 pt-12"
      >
        {/* Subtle royal badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold-400/50 bg-brown-950/60 backdrop-blur-md shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-gold-300 italic">
            Atelier D'Optique &middot; Est. 2019 &middot; Toshkent
          </span>
        </motion.div>

        {/* Central Bold Brand Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2"
        >
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-cream-50 tracking-[0.25em] font-extrabold italic select-none drop-shadow-2xl">
            OPTIC LUXE
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gold-300 tracking-[0.4em] uppercase font-medium italic">
            Haute Lunetterie &middot; Old Money Estetikasi
          </p>
        </motion.div>

        {/* Brand Concept & Vision Note */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          className="text-base sm:text-lg md:text-xl text-cream-100/90 font-display italic max-w-2xl mx-auto leading-relaxed drop-shadow"
        >
          &ldquo;Nafislik ovoz ko&lsquo;tarmaydi &mdash; u o&lsquo;zining benuqson nigohida namoyon bo&lsquo;ladi.&rdquo;
        </motion.p>

        {/* Dynamic Concept Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cream-100 text-xs italic">
            <Award className="w-3.5 h-3.5 text-gold-400" />
            <span>Titan &amp; 18K Oltin</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cream-100 text-xs italic">
            <Eye className="w-3.5 h-3.5 text-gold-400" />
            <span>Dioptriyaga Maxsus Tanlov</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cream-100 text-xs italic">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>0% Nasiya Rejalari</span>
          </div>
        </motion.div>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 rounded-full bg-cream-50 text-brown-950 px-8 py-4 font-semibold hover:bg-gold-400 hover:text-brown-950 transition-all duration-300 tracking-wider shadow-xl italic"
          >
            <span>Kolleksiyani Ko'rish</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full border border-cream-100/60 bg-brown-950/40 backdrop-blur-md text-cream-50 px-7 py-3.5 font-medium hover:bg-cream-100 hover:text-brown-950 transition-all duration-300 italic text-sm"
          >
            <span>Magazin Falsafasi</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Elegant scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mt-12 text-brown-600 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => {
          window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' });
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold italic text-brown-700">
          Kashf Qiling
        </span>
        <ChevronDown size={20} className="text-brown-800" />
      </motion.div>
    </section>
  );
}
