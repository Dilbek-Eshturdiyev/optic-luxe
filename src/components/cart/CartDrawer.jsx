import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ShieldCheck, CreditCard, Sparkles, Truck, ArrowRight, Trash2, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice, INSTALLMENT_PLANS } from '../../data/products';
import CartItem from './CartItem';
import Button from '../ui/Button';

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, totalItems, totalPrice, clearCart } = useCart();
  const [selectedPlan, setSelectedPlan] = useState(INSTALLMENT_PLANS[1]); // 6 months default
  const [activeTab, setActiveTab] = useState('full'); // 'full' or 'installment'
  const [orderSuccess, setOrderSuccess] = useState(false);

  const installmentMonthly = Math.round(
    (totalPrice * (1 + selectedPlan.interestRate / 100)) / selectedPlan.months
  );

  const handleCheckout = () => {
    setOrderSuccess(true);
    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      setCartOpen(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-brown-950/60 backdrop-blur-sm z-50"
          />

          {/* Premium Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-cream-50 z-50 shadow-2xl flex flex-col border-l border-brown-200"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-brown-200 bg-white/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brown-950 text-gold-400 flex items-center justify-center">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-brown-950 italic">
                    Sizning Tanlovingiz
                  </h2>
                  <p className="text-xs text-brown-500 italic">
                    {totalItems > 0 ? `${totalItems} dona optika mahsuloti` : "Savat hali bo'sh"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-cream-200 transition text-brown-600 cursor-pointer"
                aria-label="Yopish"
              >
                <X size={20} />
              </button>
            </div>

            {/* Success Animation Notification */}
            {orderSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-lg">
                  <CheckCircle2 size={44} />
                </div>
                <h3 className="font-display text-2xl font-bold text-brown-950 italic">
                  Buyurtmangiz Qabul Qilindi!
                </h3>
                <p className="text-sm text-brown-600 max-w-sm italic">
                  Menejerimiz siz bilan 15 daqiqa ichida bog'lanib, optika parametrlarini tasdiqlaydi.
                </p>
                <div className="p-4 bg-white rounded-2xl border border-brown-200 text-xs text-brown-700 italic space-y-1">
                  <p className="font-semibold text-brown-900">Bepul kuryer orqali yetkazib berish</p>
                  <p>Toshkent shahri bo'ylab bugun, viloyatlarga 24 soat ichida.</p>
                </div>
              </motion.div>
            ) : items.length === 0 ? (
              /* Empty State */
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <div className="w-24 h-24 rounded-full bg-cream-200 flex items-center justify-center mb-5 text-brown-400">
                  <ShoppingBag size={36} />
                </div>
                <h3 className="font-display text-xl font-bold text-brown-900 mb-2 italic">
                  Savatda hech narsa yo'q
                </h3>
                <p className="text-xs text-brown-500 max-w-xs font-body italic mb-6">
                  Bizning eksklyuziv ko'zoynaklar katalogimizdan o'zingizga yoqqan modelni tanlang
                </p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="px-6 py-3 rounded-full bg-brown-950 text-cream-50 text-xs font-semibold hover:bg-brown-900 transition italic"
                >
                  Katalogga o'tish
                </button>
              </div>
            ) : (
              <>
                {/* Item List with Stagger */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                  <AnimatePresence>
                    {items.map((item, index) => (
                      <CartItem
                        key={`${item.product.id}-${item.color}-${item.visionGrade}`}
                        item={item}
                        index={index}
                      />
                    ))}
                  </AnimatePresence>

                  {/* Delivery & Warranty Perks */}
                  <div className="grid grid-cols-2 gap-3 pt-3">
                    <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-brown-200/80 text-[11px] text-brown-700 italic">
                      <Truck className="w-4 h-4 text-gold-600 shrink-0" />
                      <span>Bepul kuryer xizmati</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-brown-200/80 text-[11px] text-brown-700 italic">
                      <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
                      <span>2 yillik rasmiy kafolat</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Payment Switcher (Naqd/Karta vs Nasiya) */}
                <div className="border-t border-brown-200 px-6 py-5 space-y-4 bg-white shadow-lg">
                  {/* Tabs */}
                  <div className="grid grid-cols-2 p-1 bg-cream-100 rounded-xl text-xs font-semibold italic">
                    <button
                      onClick={() => setActiveTab('full')}
                      className={`py-2 rounded-lg transition-all ${
                        activeTab === 'full'
                          ? 'bg-brown-950 text-cream-50 shadow'
                          : 'text-brown-700 hover:text-brown-950'
                      }`}
                    >
                      To'liq To'lov
                    </button>
                    <button
                      onClick={() => setActiveTab('installment')}
                      className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                        activeTab === 'installment'
                          ? 'bg-brown-950 text-cream-50 shadow'
                          : 'text-brown-700 hover:text-brown-950'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Nasiya (Bo'lib to'lash)</span>
                    </button>
                  </div>

                  {activeTab === 'full' ? (
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-brown-600 uppercase font-semibold italic tracking-wider">
                          Jami To'lov:
                        </span>
                        <span className="font-display text-2xl font-bold text-brown-950 italic">
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                      <p className="text-[11px] text-brown-500 italic">
                        Yetkazib berish bepul &bull; Payme, Click yoki naqd orqali to'lov
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 bg-cream-50 p-3.5 rounded-xl border border-brown-200">
                      <div className="flex items-center justify-between text-xs italic">
                        <span className="text-brown-700 font-semibold">Muddatni tanlang:</span>
                        <span className="text-emerald-700 font-bold">0% Boshlang'ich to'lov</span>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5">
                        {INSTALLMENT_PLANS.map((plan) => (
                          <button
                            key={plan.months}
                            onClick={() => setSelectedPlan(plan)}
                            className={`py-2 rounded-lg text-xs font-bold italic border transition-all ${
                              selectedPlan.months === plan.months
                                ? 'bg-brown-950 text-gold-400 border-brown-950 shadow'
                                : 'bg-white text-brown-800 border-brown-200 hover:bg-cream-100'
                            }`}
                          >
                            {plan.months} oy
                          </button>
                        ))}
                      </div>

                      <div className="flex items-baseline justify-between pt-1">
                        <span className="text-xs text-brown-600 italic">Oylik to'lov:</span>
                        <span className="font-display text-lg font-bold text-brown-950 italic">
                          {formatPrice(installmentMonthly)} / oy
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Submit Action */}
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3.5 rounded-xl bg-brown-950 text-cream-50 hover:bg-brown-900 transition-all font-semibold text-sm tracking-wide shadow-md flex items-center justify-center gap-2 italic cursor-pointer"
                  >
                    <span>
                      {activeTab === 'full' ? "Buyurtmani Rasmiylashtirish" : "Nasiyaga Ariza Yuborish"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gold-400" />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
