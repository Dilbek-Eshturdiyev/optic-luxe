import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, HelpCircle, ArrowRight, RotateCcw, Glasses } from 'lucide-react';
import { products, formatPrice } from '../../data/products';
import { Link } from 'react-router-dom';

const QUESTIONS = [
  {
    id: 1,
    title: "Ko'zoynakdan qanday maqsadda foydalanmoqchisiz?",
    options: [
      { text: "Kun bo'yi kompyuter va telefonda ishlash uchun", category: 'optical', type: 'Blue Light Filter' },
      { text: "Quyoshdan himoyalanish va ko'chada yurish uchun", category: 'sun', type: 'Polarized UV400' },
      { text: "Kundalik imidj va mashina haydash uchun", category: 'sport', type: 'Impact Resistant' },
      { text: "Oliy darajadagi tadbirlar va aristokratik uslub", category: 'fashion', type: 'Gradient' },
    ],
  },
  {
    id: 2,
    title: "Sizga qaysi material ko'proq yoqadi?",
    options: [
      { text: "Yengil va bardoshli titan (Titanium)", material: 'Titanium' },
      { text: "Klassik asetat va qo'lda sayqallangan plastmassa", material: 'Asetat' },
      { text: "18K tilla suvi yuritilgan hashamatli metall", material: 'Gold Plated' },
      { text: "Egiluvchan va faol harakatga qulay material", material: 'TR90' },
    ],
  },
  {
    id: 3,
    title: "Sizda ko'rish bo'yicha shifokor retsepti (dioptriya) bormi?",
    options: [
      { text: "Ha, uzoqni yoki yaqinni ko'rishim zaif (- / +)", hasPrescription: true },
      { text: "Yo'q, ko'rishim 100%, faqat himoya linzasi kerak", hasPrescription: false },
    ],
  },
];

export default function EyePrescriptionQuiz({ isOpen, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const handleSelect = (option) => {
    const updated = { ...answers, [currentStep]: option };
    setAnswers(updated);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate best product
      const targetCat = updated[0]?.category || 'optical';
      const best = products.find((p) => p.category === targetCat) || products[0];
      setResult(best);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-cream-50 w-full max-w-xl rounded-3xl border border-brown-200 shadow-2xl p-6 sm:p-8 relative"
        >
          <div className="flex items-center justify-between pb-4 border-b border-brown-200">
            <div className="flex items-center gap-2">
              <Glasses className="w-5 h-5 text-gold-600" />
              <h3 className="font-display text-lg font-bold text-brown-950 italic">
                Shaxsiy Optika Testi
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-xs text-brown-600 hover:text-brown-950 italic font-medium"
            >
              Yopish
            </button>
          </div>

          {!result ? (
            <div className="py-6 space-y-6">
              <div className="flex items-center justify-between text-xs text-brown-600 italic">
                <span>Savol {currentStep + 1} / {QUESTIONS.length}</span>
                <div className="flex gap-1.5">
                  {QUESTIONS.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentStep ? 'w-6 bg-brown-950' : 'w-2 bg-brown-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h4 className="font-display text-xl font-bold text-brown-950 italic leading-snug">
                {QUESTIONS[currentStep].title}
              </h4>

              <div className="space-y-2.5">
                {QUESTIONS[currentStep].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(opt)}
                    className="w-full text-left p-4 rounded-2xl border border-brown-200 bg-white hover:bg-cream-100 hover:border-brown-400 transition-all text-xs text-brown-900 font-light italic flex items-center justify-between group shadow-sm"
                  >
                    <span>{opt.text}</span>
                    <ArrowRight className="w-4 h-4 text-brown-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-6 space-y-6 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-gold-600 tracking-widest italic">
                  Sizga Tavsiya Etiladigan Model
                </span>
                <h4 className="font-display text-2xl font-bold text-brown-950 italic mt-1">
                  {result.name}
                </h4>
                <p className="text-xs text-brown-600 max-w-sm mx-auto mt-2 italic font-light">
                  Sizning javoblaringiz asosida {result.material} materialli va {result.lensType} linzali ushbu model eng mos keladi.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-brown-200 flex items-center gap-4 text-left">
                <img
                  src={result.image}
                  alt={result.name}
                  className="w-20 h-20 object-cover rounded-xl border border-brown-100"
                />
                <div className="flex-1">
                  <p className="font-display font-bold text-brown-950 italic text-sm">{result.name}</p>
                  <p className="text-xs text-brown-500 italic">{result.category.toUpperCase()} &bull; {result.material}</p>
                  <p className="font-semibold text-brown-950 italic mt-1">{formatPrice(result.price)}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="px-4 py-3 rounded-xl border border-brown-200 text-xs text-brown-700 hover:bg-cream-100 italic flex items-center gap-1.5"
                >
                  <RotateCcw size={14} /> Qayta
                </button>
                <Link
                  to={`/product/${result.id}`}
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-brown-950 text-cream-50 hover:bg-brown-900 font-semibold text-xs italic tracking-wider flex items-center justify-center gap-2 shadow"
                >
                  <span>Ko'zoynakni Ko'rish</span>
                  <ArrowRight size={14} className="text-gold-400" />
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
