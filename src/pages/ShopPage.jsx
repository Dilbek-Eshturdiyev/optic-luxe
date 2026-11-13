import React from 'react';
import ProductGrid from '../components/shop/ProductGrid';

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-semibold text-gold-600 tracking-[0.25em] uppercase italic">
          Kolleksiyalar
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-brown-950 italic">
          Eksklyuziv Ko'zoynaklar Katalogi
        </h1>
        <p className="text-sm md:text-base text-brown-600 italic">
          Oltin, titan va qo'lda sayqallangan asetat ramkalar. Dioptriya (ko'rish darajasi) va muddatli to'lov imkoniyati bilan.
        </p>
      </div>

      {/* Main Filterable Grid */}
      <ProductGrid />
    </div>
  );
}
