import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Glasses, Flame, Compass, ChevronRight, Eye } from 'lucide-react';
import VirtualTryOnModal from '../features/VirtualTryOnModal';
import EyePrescriptionQuiz from '../features/EyePrescriptionQuiz';

export default function InteractiveFeaturesBar() {
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
        {/* Feature 1: Virtual Try-On */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setIsTryOnOpen(true)}
          className="glass-card p-6 sm:p-8 rounded-3xl cursor-pointer relative overflow-hidden group border border-brown-200/80 shadow-sm"
        >
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-2xl bg-brown-950 text-gold-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Eye className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-cream-100 px-3 py-1 rounded-full italic border border-brown-200/60">
              3D Virtual Oyna
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-normal text-brown-950 italic mb-2">
            Virtual Ko'zoynak Kiyib Ko'rish
          </h3>
          <p className="text-xs text-brown-600 font-light italic leading-relaxed mb-4">
            Do'konga bormasdan turib, yuz tuzilishingizga (oval, dumaloq, kvadrat) qaysi model yarashishini real vaqt rejimida tekshirib ko'ring.
          </p>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brown-900 italic group-hover:text-gold-600 transition-colors">
            <span>Sinab ko'rish</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Feature 2: Smart Optometry Match Quiz */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setIsQuizOpen(true)}
          className="glass-card p-6 sm:p-8 rounded-3xl cursor-pointer relative overflow-hidden group border border-brown-200/80 shadow-sm"
        >
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-2xl bg-brown-950 text-gold-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Glasses className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-cream-100 px-3 py-1 rounded-full italic border border-brown-200/60">
              1 Daqiqalik Test
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-normal text-brown-950 italic mb-2">
            Optika Tanlash Yordamchisi
          </h3>
          <p className="text-xs text-brown-600 font-light italic leading-relaxed mb-4">
            Kompyuter nuri, haydash yoki shaxsiy ko'rish zaifligi darajasiga qarab 3 ta savol orqali ideal linza va ramkani aniqlang.
          </p>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brown-900 italic group-hover:text-gold-600 transition-colors">
            <span>Testdan o'tish</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <VirtualTryOnModal isOpen={isTryOnOpen} onClose={() => setIsTryOnOpen(false)} />
      <EyePrescriptionQuiz isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </>
  );
}
