import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { formatPrice } from '../../data/products';
import {
  TrendingUp,
  CreditCard,
  PieChart as PieIcon,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export default function AdminRevenue() {
  const { analytics } = useAdmin();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Yetkazildi':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 italic">
            <CheckCircle2 className="w-3 h-3" /> Yetkazildi
          </span>
        );
      case 'Yo\'lda':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 italic">
            <Clock className="w-3 h-3" /> Yo'lda
          </span>
        );
      case 'Tayyorlanmoqda':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 italic">
            <Clock className="w-3 h-3" /> Tayyorlanmoqda
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-800 italic">
            <AlertCircle className="w-3 h-3" /> {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-brown-600 tracking-wider uppercase italic">
              Umumiy Tushum
            </span>
            <span className="p-2 bg-cream-100 rounded-xl text-brown-950">
              <TrendingUp className="w-4 h-4 text-gold-600" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {formatPrice(analytics.totalRevenue)}
          </p>
          <p className="text-xs text-emerald-700 font-medium mt-2 italic">
            +18.4% o'tgan chorakka nisbatan
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-brown-600 tracking-wider uppercase italic">
              Nasiya Shartnomalari
            </span>
            <span className="p-2 bg-cream-100 rounded-xl text-brown-950">
              <CreditCard className="w-4 h-4 text-brown-800" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {formatPrice(analytics.installmentStats.totalOwed)}
          </p>
          <p className="text-xs text-brown-600 font-medium mt-2 italic">
            {analytics.installmentStats.active} ta faol shartnoma
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-brown-600 tracking-wider uppercase italic">
              O'z Vaqtida To'lash
            </span>
            <span className="p-2 bg-cream-100 rounded-xl text-brown-950">
              <PieIcon className="w-4 h-4 text-emerald-600" />
            </span>
          </div>
          <p className="font-display text-2xl font-bold text-brown-950 italic">
            {analytics.installmentStats.onTime}%
          </p>
          <p className="text-xs text-emerald-700 font-medium mt-2 italic">
            Kechikish ko'rsatkichi atigi {analytics.installmentStats.overdue}%
          </p>
        </div>
      </div>

      {/* Dynamic Graph */}
      <div className="bg-white p-6 rounded-2xl border border-brown-200/70 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl font-bold text-brown-950 italic">
              Daromad Oqimi Dinamikasi
            </h3>
            <p className="text-xs text-brown-600 italic">
              Oylar kesimida kassa tushumi va o'sish sur'atlari
            </p>
          </div>
          <button
            onClick={() => alert("Moliya hisoboti CSV formatida yuklab olindi.")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brown-950 text-cream-50 hover:bg-brown-900 text-xs font-medium italic transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Eksport (Excel)
          </button>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.revenueByMonth}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#43302b" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#43302b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f2e8e5" />
              <XAxis dataKey="month" stroke="#846358" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#846358"
                fontSize={12}
                tickLine={false}
                tickFormatter={(val) => `${val / 1000000}M`}
              />
              <Tooltip
                formatter={(value) => [formatPrice(value), "Tushum"]}
                contentStyle={{
                  backgroundColor: '#FFFDF9',
                  borderColor: '#eaddd7',
                  borderRadius: '0.75rem',
                  fontStyle: 'italic',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#43302b"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Ledger */}
      <div className="bg-white rounded-2xl border border-brown-200/70 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-brown-100 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-brown-950 italic">
              So'nggi Moliyaviy Tranzaksiyalar
            </h3>
            <p className="text-xs text-brown-600 italic">
              Kirim va buyurtmalar tarixi
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-brown-600 italic">
            <Calendar className="w-4 h-4" /> Bugungi operatsiyalar
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-100/70 text-xs uppercase font-semibold text-brown-700 italic border-b border-brown-200">
              <tr>
                <th className="px-6 py-3.5">Buyurtma ID</th>
                <th className="px-6 py-3.5">Mijoz</th>
                <th className="px-6 py-3.5">Qiymati</th>
                <th className="px-6 py-3.5">Holati</th>
                <th className="px-6 py-3.5">Sana</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brown-100 font-medium">
              {analytics.recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-cream-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-brown-950 font-bold">
                    #{ord.id}
                  </td>
                  <td className="px-6 py-4 text-brown-900 italic">
                    {ord.customer}
                  </td>
                  <td className="px-6 py-4 font-semibold text-brown-950 italic">
                    {formatPrice(ord.total)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(ord.status)}
                  </td>
                  <td className="px-6 py-4 text-xs text-brown-600 italic">
                    {ord.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
