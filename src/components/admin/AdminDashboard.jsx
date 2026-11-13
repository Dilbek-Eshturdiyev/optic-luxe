import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { formatPrice } from '../../data/products';
import AdminAnalytics from './AdminAnalytics';
import AdminRevenue from './AdminRevenue';
import AdminInventory from './AdminInventory';
import AdminProducts from './AdminProducts';
import {
  LayoutDashboard,
  BarChart3,
  DollarSign,
  Package,
  Layers,
  LogOut,
  ArrowLeft,
  Calendar,
  Sparkles,
  TrendingUp,
  ShoppingBag,
  Users
} from 'lucide-react';

export default function AdminDashboard() {
  const { isAdmin, analytics, logoutAdmin } = useAdmin();
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-cream-50 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-display text-2xl font-bold text-brown-950 mb-2 italic">
          Ruxsat cheklangan
        </h2>
        <p className="text-sm text-brown-600 mb-6 italic">
          Ushbu boshqaruv bo'limiga kirish uchun xavfsizlik kodi talab etiladi.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-full bg-brown-950 text-cream-50 text-xs font-semibold hover:bg-brown-900 transition-colors italic"
        >
          Asosiy Sahifaga Qaytish
        </button>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', label: 'Umumiy Holat', icon: LayoutDashboard },
    { id: 'revenue', label: 'Tushumlar & Kassa', icon: DollarSign },
    { id: 'analytics', label: 'Tahlillar & Konversiya', icon: BarChart3 },
    { id: 'inventory', label: 'Ombor Zaxiralari', icon: Package },
    { id: 'products', label: 'Ko\'zoynaklar', icon: Layers },
  ];

  return (
    <div className="min-h-screen bg-cream-50 flex font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-brown-950 text-cream-50 flex flex-col justify-between shrink-0 shadow-xl fixed inset-y-0 left-0 z-40">
        <div>
          {/* Logo Header */}
          <div className="p-6 border-b border-brown-900 flex items-center justify-between">
            <div>
              <h1 className="font-display text-lg font-bold tracking-widest text-cream-50 italic">
                OPTIC LUXE
              </h1>
              <span className="text-[10px] text-gold-400 font-semibold tracking-wider uppercase italic">
                Boshqaruv Konsoli
              </span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all italic ${
                    isActive
                      ? 'bg-brown-900 text-gold-400 shadow-inner'
                      : 'text-cream-300 hover:bg-brown-900/50 hover:text-cream-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-400' : 'text-cream-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-brown-900 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs text-cream-300 hover:text-cream-50 hover:bg-brown-900/60 transition-colors italic"
          >
            <ArrowLeft className="w-4 h-4" /> Saytga qaytish
          </button>
          <button
            onClick={() => {
              logoutAdmin();
              navigate('/');
            }}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs text-rose-300 hover:text-rose-100 hover:bg-rose-950/40 transition-colors italic"
          >
            <LogOut className="w-4 h-4" /> Chiqish
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {/* Top greeting bar */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-brown-200">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-brown-600 font-semibold italic">
              Nazorat Markazi
            </span>
            <h2 className="font-display text-2xl font-bold text-brown-950 italic">
              Salom, Do'kon Boshqaruvchisi
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-brown-700 italic bg-white px-4 py-2 rounded-xl border border-brown-200 shadow-sm">
            <Calendar className="w-4 h-4 text-brown-500" />
            <span>Bugun: 13-Noyabr, 2026-yil</span>
          </div>
        </header>

        {/* Dynamic Views */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-brown-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-semibold text-brown-600 italic">
                    Jami Tushum
                  </span>
                  <DollarSign className="w-4 h-4 text-gold-600" />
                </div>
                <p className="font-display text-2xl font-bold text-brown-950 italic">
                  {formatPrice(analytics.totalRevenue)}
                </p>
                <p className="text-xs text-emerald-700 font-medium mt-1 italic">
                  +18.4% o'tgan oydan
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-brown-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-semibold text-brown-600 italic">
                    Oylik Savdo
                  </span>
                  <TrendingUp className="w-4 h-4 text-brown-800" />
                </div>
                <p className="font-display text-2xl font-bold text-brown-950 italic">
                  {formatPrice(analytics.monthlyRevenue)}
                </p>
                <p className="text-xs text-brown-600 font-medium mt-1 italic">
                  Reja: 92% bajarildi
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-brown-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-semibold text-brown-600 italic">
                    Buyurtmalar Soni
                  </span>
                  <ShoppingBag className="w-4 h-4 text-brown-800" />
                </div>
                <p className="font-display text-2xl font-bold text-brown-950 italic">
                  {analytics.totalOrders.toLocaleString()} ta
                </p>
                <p className="text-xs text-emerald-700 font-medium mt-1 italic">
                  Bu oyda {analytics.monthlyOrders} ta yangi
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-brown-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-semibold text-brown-600 italic">
                    Tashriflar
                  </span>
                  <Users className="w-4 h-4 text-brown-800" />
                </div>
                <p className="font-display text-2xl font-bold text-brown-950 italic">
                  {analytics.visitors.toLocaleString()}
                </p>
                <p className="text-xs text-brown-600 font-medium mt-1 italic">
                  Konversiya ko'rsatkichi {analytics.conversionRate}%
                </p>
              </div>
            </div>

            {/* Quick Chart and Orders snapshot */}
            <AdminRevenue />
          </div>
        )}

        {activeTab === 'revenue' && <AdminRevenue />}
        {activeTab === 'analytics' && <AdminAnalytics />}
        {activeTab === 'inventory' && <AdminInventory />}
        {activeTab === 'products' && <AdminProducts />}
      </main>
    </div>
  );
}
