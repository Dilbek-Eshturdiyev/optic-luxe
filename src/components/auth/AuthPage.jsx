import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import SocialButtons from './SocialButtons';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // If already authenticated, redirect to profile
  if (isAuthenticated) {
    navigate('/profile', { replace: true });
    return null;
  }

  const handleSuccess = () => {
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-white rounded-2xl shadow-sm border border-brown-100 p-8"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold text-brown-950 tracking-wide">
              OPTIC LUXE
            </h1>
            <p className="text-brown-400 text-sm mt-1 font-body">
              Premium ko'zoynak magazini
            </p>
          </div>

          {/* Heading */}
          <h2 className="font-display text-2xl text-brown-900 text-center mb-6">
            {mode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
          </h2>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {mode === 'login' ? (
                <LoginForm onSuccess={handleSuccess} />
              ) : (
                <RegisterForm onSuccess={handleSuccess} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Social Buttons */}
          <SocialButtons />

          {/* Toggle */}
          <div className="text-center mt-6 pt-4 border-t border-brown-100">
            <p className="text-sm text-brown-500 font-body">
              {mode === 'login'
                ? 'Hisobingiz yo\'qmi?'
                : 'Hisobingiz bormi?'}{' '}
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-brown-900 font-semibold hover:text-gold-500 transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Yangi hisob yaratish' : 'Kiring'}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
