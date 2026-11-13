import React, { useState } from 'react';
import { products, formatPrice } from '../../data/products';
import { Package, AlertTriangle, CheckCircle, Search, Filter, RefreshCw } from 'lucide-react';

export default function AdminInventory() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = products.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.material.toLowerCase().includes(search.toLowerCase());
    if (filter === 'low') return matchSearch && item.stockCount < 15;
    if (filter === 'sufficient') return matchSearch && item.stockCount >= 15;
    return matchSearch;
  });

  const totalStockUnits = products.reduce((acc, curr) => acc + curr.stockCount, 0);
  const lowStockCount = products.filter((p) => p.stockCount < 15).length;

  return (
    <div className="space-y-8">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-cream-100 rounded-xl text-brown-900">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-brown-600 font-semibold uppercase tracking-wider italic">
              Barcha Modellari
            </span>
            <p className="font-display text-2xl font-bold text-brown-950 italic">
              {products.length} xil
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-brown-600 font-semibold uppercase tracking-wider italic">
              Ombordagi Mahsulotlar
            </span>
            <p className="font-display text-2xl font-bold text-brown-950 italic">
              {totalStockUnits} dona
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-800 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-brown-600 font-semibold uppercase tracking-wider italic">
              Tugab Borayotganlar
            </span>
            <p className="font-display text-2xl font-bold text-brown-950 italic">
              {lowStockCount} model
            </p>
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white p-4 rounded-2xl border border-brown-200/70 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-brown-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Model yoki material bo'yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brown-200 bg-cream-50 text-brown-950 text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-2 rounded-xl text-xs font-medium italic transition-colors ${
              filter === 'all'
                ? 'bg-brown-950 text-cream-50'
                : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
            }`}
          >
            Barchasi
          </button>
          <button
            onClick={() => setFilter('low')}
            className={`px-3 py-2 rounded-xl text-xs font-medium italic transition-colors ${
              filter === 'low'
                ? 'bg-amber-800 text-white'
                : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
            }`}
          >
            Kam qolganlar
          </button>
          <button
            onClick={() => setFilter('sufficient')}
            className={`px-3 py-2 rounded-xl text-xs font-medium italic transition-colors ${
              filter === 'sufficient'
                ? 'bg-emerald-800 text-white'
                : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
            }`}
          >
            Yetarli zaxira
          </button>
        </div>
      </div>

      {/* Table view */}
      <div className="bg-white rounded-2xl border border-brown-200/70 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-100/70 text-xs uppercase font-semibold text-brown-700 italic border-b border-brown-200">
              <tr>
                <th className="px-6 py-4">Mahsulot</th>
                <th className="px-6 py-4">Kategoriya</th>
                <th className="px-6 py-4">Material</th>
                <th className="px-6 py-4">Narxi</th>
                <th className="px-6 py-4">Zaxira Soni</th>
                <th className="px-6 py-4">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brown-100 font-medium">
              {filtered.map((item) => {
                const isLow = item.stockCount < 15;
                const isCritical = item.stockCount < 10;
                return (
                  <tr key={item.id} className="hover:bg-cream-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover border border-brown-200 shrink-0"
                        />
                        <div>
                          <p className="font-display font-bold text-brown-950 italic text-sm">
                            {item.name}
                          </p>
                          <p className="text-xs text-brown-500 italic">
                            {item.brand}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-brown-700 italic uppercase">
                      {item.category}
                    </td>
                    <td className="px-6 py-4 text-xs text-brown-600 italic">
                      {item.material}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-brown-950 italic">
                      {formatPrice(item.price)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-sm text-brown-950 italic font-mono">
                        {item.stockCount} dona
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {isCritical ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 italic">
                          <AlertTriangle className="w-3 h-3" /> Zudlik bilan to'ldiring
                        </span>
                      ) : isLow ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 italic">
                          <AlertTriangle className="w-3 h-3" /> Kam qoldi
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 italic">
                          <CheckCircle className="w-3 h-3" /> Omborda yetarli
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
