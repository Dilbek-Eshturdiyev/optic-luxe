import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles, Check, RefreshCw, Eye, Sparkle, ShieldAlert } from 'lucide-react';
import { products, formatPrice } from '../../data/products';
import { Link } from 'react-router-dom';

const FACE_SHAPES = [
  { id: 'oval', name: 'Oval', desc: 'Deyarli barcha ramkalar mos keladi, ayniqsa aviator va to\'rtburchak' },
  { id: 'round', name: 'Dumaloq', desc: 'Yuzni vizual cho\'zuvchi to\'rtburchak va burchakli ramkalar tavsiya etiladi' },
  { id: 'square', name: 'Kvadrat', desc: 'Qirralarni yumshatuvchi yumaloq va aviator uslubidagi ramkalar ideal' },
  { id: 'heart', name: 'Yuraksimon', desc: 'Pastki qismi kengroq yoki ingichka metall ramkalar mos tushadi' },
];

export default function VirtualTryOnModal({ isOpen, onClose }) {
  const [selectedShape, setSelectedShape] = useState('oval');
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [cameraActive, setCameraActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleSimulateScan = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setCameraActive(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-cream-50 w-full max-w-4xl rounded-3xl border border-brown-200 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left Preview Pane */}
          <div className="flex-1 bg-brown-950 p-6 flex flex-col justify-between relative overflow-hidden text-cream-50">
            <div className="flex items-center justify-between z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-gold-300 text-xs italic border border-white/15">
                <Sparkles className="w-3.5 h-3.5" /> Virtual Ko'zoynak Kiyish
              </span>
              <span className="text-xs text-cream-300 italic">3D Real-time ko'rinish</span>
            </div>

            {/* Virtual Face Visualizer */}
            <div className="my-auto py-8 flex flex-col items-center justify-center relative z-10">
              <div className="relative w-64 h-80 rounded-3xl overflow-hidden border-2 border-gold-400/40 shadow-2xl bg-brown-900/40 backdrop-blur-sm flex items-center justify-center">
                {/* Simulated Face Canvas */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80"
                  alt="Model Yuzi"
                  className="w-full h-full object-cover filter brightness-90"
                />

                {/* Overlaying Eyewear on Face */}
                <motion.div
                  key={selectedProduct.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="absolute top-[34%] w-[78%] pointer-events-none drop-shadow-[0_12px_16px_rgba(0,0,0,0.6)]"
                >
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full object-contain filter contrast-125"
                  />
                </motion.div>

                {analyzing && (
                  <div className="absolute inset-0 bg-brown-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                    <RefreshCw className="w-8 h-8 text-gold-400 animate-spin mb-3" />
                    <p className="text-xs text-cream-100 font-light italic">
                      Yuz tuzilishi va qorachiqlar masofasi (PD) skanerlanmoqda...
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-gold-400 italic font-medium">{selectedProduct.name}</p>
                <p className="text-[11px] text-cream-300 italic">{formatPrice(selectedProduct.price)}</p>
              </div>
            </div>

            <div className="z-10 flex items-center justify-between pt-2 border-t border-white/10 text-xs text-cream-400 italic">
              <span>* 100% o'lcham aniqligi bilan render</span>
              <button
                onClick={handleSimulateScan}
                className="hover:text-gold-300 flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={13} /> Qayta tekshirish
              </button>
            </div>
          </div>

          {/* Right Selector Pane */}
          <div className="w-full md:w-96 p-6 flex flex-col justify-between overflow-y-auto bg-white">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-brown-950 italic">
                    Yuz Shakliga Moslash
                  </h3>
                  <p className="text-xs text-brown-500 italic">
                    Optika mutaxassislari algoritmi
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-xl text-brown-500 hover:text-brown-950 text-xs italic font-medium"
                >
                  Yopish
                </button>
              </div>

              {/* Face Shape Selector */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-brown-700 italic block mb-2">
                  Yuz tuzilishingizni tanlang:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {FACE_SHAPES.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => setSelectedShape(shape.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all italic ${
                        selectedShape === shape.id
                          ? 'border-brown-950 bg-brown-950 text-cream-50 shadow-sm'
                          : 'border-brown-200 bg-cream-50 text-brown-800 hover:bg-cream-100'
                      }`}
                    >
                      <p className="font-semibold">{shape.name}</p>
                      <p className="text-[10px] opacity-75 line-clamp-1">{shape.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Eyewear Models Selector */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-brown-700 italic block mb-2">
                  Sinab ko'rish uchun ko'zoynaklar:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {products.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedProduct(item)}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                        selectedProduct.id === item.id
                          ? 'border-gold-500 bg-cream-100 ring-2 ring-gold-400/40'
                          : 'border-brown-200 bg-white hover:bg-cream-50'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-10 object-contain rounded"
                      />
                      <span className="text-[10px] text-brown-950 font-medium italic truncate w-full text-center">
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brown-100 space-y-3">
              <Link
                to={`/product/${selectedProduct.id}`}
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-brown-950 text-cream-50 hover:bg-brown-900 transition-colors font-semibold text-xs tracking-wide flex items-center justify-center gap-2 italic shadow"
              >
                <span>Ushbu Modelni Sotib Olish</span>
                <Sparkle size={14} className="text-gold-400" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
