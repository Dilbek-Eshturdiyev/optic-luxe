import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Package,
  Settings,
  LogOut,
  Mail,
  Phone,
  Bell,
  Globe,
  ChevronRight,
  CheckCircle,
  Clock,
  Truck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { formatPrice } from '../../data/products';

const TABS = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'orders', label: 'Buyurtmalar', icon: Package },
  { id: 'settings', label: 'Sozlamalar', icon: Settings },
];

const MOCK_ORDERS = [
  {
    id: 'OL-2024-001',
    date: '2024-11-10',
    status: 'delivered',
    statusLabel: 'Yetkazildi',
    items: [{ name: 'Heritage Aviator', qty: 1 }],
    total: 890000,
  },
  {
    id: 'OL-2024-002',
    date: '2024-11-05',
    status: 'shipping',
    statusLabel: 'Yo\'lda',
    items: [
      { name: 'Monaco Round', qty: 1 },
      { name: 'Windsor Classic', qty: 1 },
    ],
    total: 1900000,
  },
  {
    id: 'OL-2024-003',
    date: '2024-10-28',
    status: 'delivered',
    statusLabel: 'Yetkazildi',
    items: [{ name: 'Victoria Cat-Eye', qty: 2 }],
    total: 1560000,
  },
  {
    id: 'OL-2024-004',
    date: '2024-10-15',
    status: 'processing',
    statusLabel: 'Tayyorlanmoqda',
    items: [{ name: 'Oxford Scholar', qty: 1 }],
    total: 950000,
  },
];

const statusIcons = {
  delivered: CheckCircle,
  shipping: Truck,
  processing: Clock,
};

const statusColors = {
  delivered: 'text-green-600 bg-green-50',
  shipping: 'text-blue-600 bg-blue-50',
  processing: 'text-amber-600 bg-amber-50',
};

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [editForm, setEditForm] = useState(null);
  const [notifications, setNotifications] = useState({
    orders: true,
    promotions: false,
    news: true,
  });
  const [language, setLanguage] = useState('uz');

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-brown-100 flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-brown-400" />
          </div>
          <h2 className="font-display text-xl text-brown-900 mb-2">
            Iltimos, avval kiring
          </h2>
          <p className="text-brown-400 text-sm mb-6 font-body">
            Profilingizni ko'rish uchun tizimga kiring
          </p>
          <Link to="/auth">
            <Button variant="primary" size="lg">
              Kirish
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const initials =
    (user.avatar || (user.firstName?.[0] || '') + (user.lastName?.[0] || ''))
      .toUpperCase()
      .slice(0, 2) || '?';

  const startEdit = () => {
    setEditForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      phone: user.phone || '',
      email: user.email || '',
    });
  };

  const saveProfile = () => {
    if (editForm) {
      updateProfile(editForm);
      setEditForm(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream-50 py-8 px-4 pb-32">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-brown-100 mb-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-brown-200 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-display font-bold text-brown-700">
                {initials}
              </span>
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-xl font-bold text-brown-950 truncate">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-brown-400 text-sm font-body truncate">
                {user.email}
              </p>
              {user.provider && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-cream-200 text-brown-600 text-xs font-medium">
                  {user.provider} orqali
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-brown-100 mb-6">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === id
                  ? 'bg-brown-950 text-cream-50'
                  : 'text-brown-500 hover:text-brown-700 hover:bg-cream-100'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brown-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-lg font-semibold text-brown-900">
                  Shaxsiy ma'lumotlar
                </h2>
                {!editForm && (
                  <Button variant="ghost" size="sm" onClick={startEdit}>
                    Tahrirlash
                  </Button>
                )}
              </div>

              {editForm ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label="Ism"
                      icon={User}
                      value={editForm.firstName}
                      onChange={(e) =>
                        setEditForm({ ...editForm, firstName: e.target.value })
                      }
                    />
                    <Input
                      label="Familiya"
                      icon={User}
                      value={editForm.lastName}
                      onChange={(e) =>
                        setEditForm({ ...editForm, lastName: e.target.value })
                      }
                    />
                  </div>
                  <Input
                    label="Telefon"
                    icon={Phone}
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                  />
                  <Input
                    label="Email"
                    icon={Mail}
                    type="email"
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({ ...editForm, email: e.target.value })
                    }
                  />
                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="primary"
                      size="md"
                      className="flex-1"
                      onClick={saveProfile}
                    >
                      Saqlash
                    </Button>
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={() => setEditForm(null)}
                    >
                      Bekor qilish
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {[
                    { label: 'Ism', value: user.firstName, icon: User },
                    { label: 'Familiya', value: user.lastName, icon: User },
                    { label: 'Telefon', value: user.phone || 'Kiritilmagan', icon: Phone },
                    { label: 'Email', value: user.email, icon: Mail },
                  ].map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 py-3 border-b border-brown-50 last:border-0"
                    >
                      <Icon size={18} className="text-brown-400" />
                      <div>
                        <p className="text-xs text-brown-400 font-body">{label}</p>
                        <p className="text-sm text-brown-800 font-medium">
                          {value || '—'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              {MOCK_ORDERS.map((order) => {
                const StatusIcon = statusIcons[order.status];
                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-brown-100"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-brown-900">
                          {order.id}
                        </p>
                        <p className="text-xs text-brown-400 font-body">
                          {order.date}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}
                      >
                        <StatusIcon size={14} />
                        {order.statusLabel}
                      </span>
                    </div>
                    <div className="space-y-1 mb-3">
                      {order.items.map((item, i) => (
                        <p key={i} className="text-sm text-brown-600 font-body">
                          {item.name}
                          {item.qty > 1 && ` × ${item.qty}`}
                        </p>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-brown-50">
                      <p className="text-sm font-semibold text-brown-900">
                        {formatPrice(order.total)}
                      </p>
                      <ChevronRight size={16} className="text-brown-300" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              {/* Notifications */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-brown-100">
                <h3 className="font-display text-lg font-semibold text-brown-900 mb-4 flex items-center gap-2">
                  <Bell size={18} />
                  Bildirishnomalar
                </h3>
                <div className="space-y-3">
                  {[
                    { key: 'orders', label: 'Buyurtma yangiliklari' },
                    { key: 'promotions', label: 'Aksiya va chegirmalar' },
                    { key: 'news', label: 'Yangiliklar va bloglar' },
                  ].map(({ key, label }) => (
                    <label
                      key={key}
                      className="flex items-center justify-between py-2 cursor-pointer"
                    >
                      <span className="text-sm text-brown-700 font-body">
                        {label}
                      </span>
                      <div
                        onClick={() =>
                          setNotifications((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer ${
                          notifications[key] ? 'bg-brown-950' : 'bg-brown-200'
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                            notifications[key]
                              ? 'translate-x-[22px]'
                              : 'translate-x-0.5'
                          }`}
                        />
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-brown-100">
                <h3 className="font-display text-lg font-semibold text-brown-900 mb-4 flex items-center gap-2">
                  <Globe size={18} />
                  Til
                </h3>
                <div className="flex gap-2">
                  {[
                    { value: 'uz', label: "O'zbek" },
                    { value: 'ru', label: 'Русский' },
                    { value: 'en', label: 'English' },
                  ].map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => setLanguage(value)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                        language === value
                          ? 'bg-brown-950 text-cream-50'
                          : 'bg-cream-100 text-brown-600 hover:bg-cream-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logout */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-brown-100">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full !border-red-300 !text-red-600 hover:!bg-red-50 hover:!text-red-700"
                  onClick={handleLogout}
                >
                  <LogOut size={18} className="mr-2" />
                  Chiqish
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
