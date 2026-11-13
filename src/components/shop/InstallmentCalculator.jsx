import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { INSTALLMENT_PLANS, formatPrice } from '../../data/products';

export default function InstallmentCalculator({ price, isOpen, onClose }) {
  const [selectedPlan, setSelectedPlan] = useState(0);

  const plan = INSTALLMENT_PLANS[selectedPlan];
  const totalAmount = price * (1 + plan.interestRate / 100);
  const monthlyPayment = totalAmount / plan.months;
  const interestAmount = totalAmount - price;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brown-950/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-cream-50 rounded-2xl shadow-2xl w-full max-w-md p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl text-brown-950">
                  Nasiya kalkulyatori
                </h3>
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-cream-200 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-brown-600" />
                </button>
              </div>

              {/* Plan selector */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {INSTALLMENT_PLANS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPlan(i)}
                    className={`py-3 px-3 rounded-xl text-sm font-medium transition-colors ${
                      selectedPlan === i
                        ? 'bg-brown-950 text-cream-50'
                        : 'bg-cream-200 text-brown-700 hover:bg-cream-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Breakdown */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-brown-100">
                  <span className="text-brown-600 text-sm">Mahsulot narxi</span>
                  <span className="font-medium text-brown-950">
                    {formatPrice(price)}
                  </span>
                </div>

                {interestAmount > 0 && (
                  <div className="flex justify-between items-center py-3 border-b border-brown-100">
                    <span className="text-brown-600 text-sm">
                      Foiz ({plan.interestRate}%)
                    </span>
                    <span className="font-medium text-brown-950">
                      {formatPrice(Math.round(interestAmount))}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center py-3 border-b border-brown-100">
                  <span className="text-brown-600 text-sm">Jami summa</span>
                  <span className="font-medium text-brown-950">
                    {formatPrice(Math.round(totalAmount))}
                  </span>
                </div>

                <div className="flex justify-between items-center py-4 bg-cream-100 rounded-xl px-4">
                  <span className="text-brown-700 font-medium">
                    Oylik to'lov
                  </span>
                  <span className="font-display text-2xl text-brown-950">
                    {formatPrice(Math.round(monthlyPayment))}
                  </span>
                </div>

                <p className="text-xs text-brown-400 text-center mt-2">
                  {plan.months} oy × {formatPrice(Math.round(monthlyPayment))}
                </p>
              </div>

              {/* CTA */}
              <button
                onClick={onClose}
                className="w-full mt-6 bg-brown-950 text-cream-50 py-3 rounded-full font-medium hover:bg-brown-900 transition-colors"
              >
                Tushunarli
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
