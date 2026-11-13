import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { Lock, Eye, EyeOff, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function AdminTrigger({ onOpen }) {
  return (
    <button
      onClick={onOpen}
      title="Sistemaviy sozlamalar"
      aria-label="Admin panelga kirish"
      className="fixed bottom-2 right-2 w-3.5 h-3.5 rounded-full bg-brown-950/20 hover:bg-brown-950/80 transition-all duration-300 z-50 cursor-pointer focus:outline-none"
    />
  );
}

export function AdminCodeModal({ isOpen, onClose }) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState(false);
  const { verifyCode } = useAdmin();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (verifyCode(code)) {
      setError(false);
      setCode('');
      onClose();
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-sm p-6 bg-cream-50 rounded-2xl shadow-2xl border border-brown-200"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-brown-600 hover:text-brown-950 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-brown-100 flex items-center justify-center text-brown-900">
              <Lock className="w-5 h-5 text-brown-800" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-brown-950 italic">
                Boshqaruv Tizimi
              </h3>
              <p className="text-xs text-brown-600 italic">
                Maxfiy xavfsizlik kalitini kiriting
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showCode ? 'text' : 'password'}
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError(false);
                }}
                placeholder="Kod: 1231"
                autoFocus
                className={`w-full px-4 py-3 pr-10 text-center tracking-[0.3em] font-mono text-lg rounded-xl border ${
                  error ? 'border-red-500 bg-red-50/50' : 'border-brown-200 bg-white'
                } text-brown-950 focus:outline-none focus:ring-2 focus:ring-brown-800`}
              />
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-500 hover:text-brown-800"
              >
                {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-600 text-center italic"
              >
                Kiritilgan maxfiy kod noto'g'ri. Qayta urinib ko'ring.
              </motion.p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-brown-950 text-cream-50 rounded-xl font-medium tracking-wide hover:bg-brown-900 transition-colors shadow-md flex items-center justify-center gap-2 italic"
            >
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              Tasdiqlash va Kirish
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
