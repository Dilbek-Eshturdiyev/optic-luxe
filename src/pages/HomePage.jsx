import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import FeaturedCollection from '../components/home/FeaturedCollection';
import VisionGuide from '../components/home/VisionGuide';
import DiscountBanner from '../components/home/DiscountBanner';
import AboutStore from '../components/home/AboutStore';
import Testimonials from '../components/home/Testimonials';
import InteractiveFeaturesBar from '../components/features/InteractiveFeaturesBar';
import { ShieldCheck, Sparkles, Award, Eye } from 'lucide-react';

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="space-y-16 md:space-y-28 overflow-hidden">
      {/* Immersive Old-Money Hero with Parallax Image */}
      <Hero />

      {/* Interactive Experience Center (Virtual Try-on & Optometry Quiz) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveFeaturesBar />
      </section>

      {/* Intro Facts / Entrance Information — Softly Assembles on Scroll with Glass Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 rounded-3xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="w-12 h-12 rounded-2xl bg-cream-200/80 flex items-center justify-center text-brown-950 mb-5 group-hover:scale-105 transition-transform">
              <Eye className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-normal text-brown-950 mb-2 italic">
              Shaxsiy Dioptriya & Maslahat
            </h3>
            <p className="text-xs text-brown-700 leading-relaxed font-light italic">
              Ko'rish darajangizga moslangan Germaniya va Yaponiya optik linzalari. Bepul tekshiruv va kompyuter nurlaridan to'liq himoya.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-card p-8 rounded-3xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="w-12 h-12 rounded-2xl bg-cream-200/80 flex items-center justify-center text-brown-950 mb-5 group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-normal text-brown-950 mb-2 italic">
              Aristokratik Materiallar
            </h3>
            <p className="text-xs text-brown-700 leading-relaxed font-light italic">
              Titan qotishmasi, 18K oltin qoplama va qo'lda sayqallangan asetat ramkalar. Yengil, mustahkam va teriga hypoallergenic.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-card p-8 rounded-3xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="w-12 h-12 rounded-2xl bg-cream-200/80 flex items-center justify-center text-brown-950 mb-5 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-xl font-normal text-brown-950 mb-2 italic">
              Halol & Foizsiz Nasiya
            </h3>
            <p className="text-xs text-brown-700 leading-relaxed font-light italic">
              3 dan 12 oygacha boshlang'ich to'lovsiz bo'lib to'lash. Ortiqcha hujjatlarsiz, bir necha daqiqada onlayn rasmiylashtirish.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Concept & Vision Matching Section — Scroll Assembling */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <VisionGuide />
      </motion.section>

      {/* Exclusive Collection — Scroll Assembling */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <FeaturedCollection />
      </motion.section>

      {/* Special Offer Banner — Scroll Assembling */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <DiscountBanner />
      </motion.section>

      {/* Brand Heritage & Concept Story — Scroll Assembling */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <AboutStore />
      </motion.section>

      {/* Client Reviews — Scroll Assembling */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
      >
        <Testimonials />
      </motion.section>
    </div>
  );
}
