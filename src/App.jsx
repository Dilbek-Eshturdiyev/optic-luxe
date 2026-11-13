import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Dock from './components/layout/Dock';
import PageTransition from './components/layout/PageTransition';
import CartDrawer from './components/cart/CartDrawer';
import { AdminTrigger, AdminCodeModal } from './components/admin/AdminGate';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import AuthPage from './components/auth/AuthPage';
import ProfilePage from './components/profile/ProfilePage';
import AdminDashboard from './components/admin/AdminDashboard';

export default function App() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-cream-50 text-brown-950 flex flex-col font-body selection:bg-brown-200 selection:text-brown-950">
      {/* Top Navbar — shown on customer views */}
      {!isAdminRoute && <Navbar />}

      {/* Main Content View with Page Transition */}
      <main className="flex-1">
        <PageTransition>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </PageTransition>
      </main>

      {/* Apple-style floating Dock at bottom */}
      {!isAdminRoute && <Dock />}

      {/* Interactive Cart Drawer */}
      <CartDrawer />

      {/* Discreet Admin Entrance Trigger (Hidden button on bottom-right, code 1231) */}
      {!isAdminRoute && (
        <>
          <AdminTrigger onOpen={() => setIsAdminModalOpen(true)} />
          <AdminCodeModal
            isOpen={isAdminModalOpen}
            onClose={() => setIsAdminModalOpen(false)}
          />
        </>
      )}
    </div>
  );
}
