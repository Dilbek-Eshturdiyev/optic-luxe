import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { formatPrice } from '../../data/products';
import { Users, Eye, Target, Award, ShoppingBag, ArrowUpRight } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function AdminAnalytics() {
  const { analytics } = useAdmin();

  const PIE_COLORS = ['#43302b', '#846358', '#bfa094', '#d2bab0', '#C4A35A'];

  return (
    <div className="space-y-8">
      {/* Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between text-brown-500 mb-2">
            <span className="text-xs uppercase font-semibold italic tracking-wider">
              Konversiya
            </span>
            <Target className="w-4 h-4 text-brown-800" />
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {analytics.conversionRate}%
          </p>
          <span className="inline-flex items-center text-xs text-emerald-700 font-medium mt-1 italic">
            <ArrowUpRight className="w-3.5 h-3.5" /> +0.6% o'sish
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between text-brown-500 mb-2">
            <span className="text-xs uppercase font-semibold italic tracking-wider">
              O'rtacha Chek
            </span>
            <ShoppingBag className="w-4 h-4 text-gold-600" />
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {formatPrice(analytics.averageOrder)}
          </p>
          <span className="inline-flex items-center text-xs text-brown-600 mt-1 italic">
            Har bir buyurtmaga to'g'ri keluvchi
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between text-brown-500 mb-2">
            <span className="text-xs uppercase font-semibold italic tracking-wider">
              Tashriflar
            </span>
            <Eye className="w-4 h-4 text-brown-800" />
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {analytics.visitors.toLocaleString()}
          </p>
          <span className="inline-flex items-center text-xs text-emerald-700 font-medium mt-1 italic">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12.3% bu oyda
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between text-brown-500 mb-2">
            <span className="text-xs uppercase font-semibold italic tracking-wider">
              Doimiy Mijozlar
            </span>
            <Users className="w-4 h-4 text-brown-800" />
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {analytics.returningCustomers}%
          </p>
          <span className="inline-flex items-center text-xs text-brown-600 mt-1 italic">
            Sodiqlik dasturi a'zolari
          </span>
        </div>
      </div>

      {/* Two Column Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Share */}
        <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
          <h3 className="font-display text-lg font-bold text-brown-950 mb-1 italic">
            Kategoriyalar Bo'yicha Talab
          </h3>
          <p className="text-xs text-brown-600 mb-6 italic">
            Ko'zoynak turlarining umumiy savdodagi ulushi
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.categorySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f2e8e5" />
                <XAxis dataKey="category" stroke="#846358" fontSize={12} tickLine={false} />
                <YAxis stroke="#846358" fontSize={12} tickLine={false} />
                <Tooltip
                  formatter={(val) => [`${val}%`, 'Ulus']}
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#eaddd7',
                    borderRadius: '0.75rem',
                    fontStyle: 'italic',
                  }}
                />
                <Bar dataKey="percentage" fill="#43302b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performing Collections */}
        <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
          <h3 className="font-display text-lg font-bold text-brown-950 mb-1 italic">
            Eng Ko'p Sotilgan Modellar
          </h3>
          <p className="text-xs text-brown-600 mb-6 italic">
            Mijozlar tomonidan eng ko'p tanlangan ramkalar
          </p>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.topProducts}
                  dataKey="sold"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={4}
                >
                  {analytics.topProducts.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${val} dona`, name]}
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#eaddd7',
                    borderRadius: '0.75rem',
                    fontStyle: 'italic',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 text-xs italic">
            {analytics.topProducts.map((p, idx) => (
              <div key={p.name} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                <span className="truncate text-brown-800">{p.name}</span>
                <span className="font-bold text-brown-950 ml-auto">{p.sold}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
