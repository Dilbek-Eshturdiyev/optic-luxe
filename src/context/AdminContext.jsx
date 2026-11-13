import { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext(null);

const ADMIN_CODE = '1231';

const mockAnalytics = {
  totalRevenue: 287450000,
  monthlyRevenue: 42300000,
  totalOrders: 1247,
  monthlyOrders: 186,
  averageOrder: 890000,
  conversionRate: 3.8,
  visitors: 48920,
  returningCustomers: 34,
  revenueByMonth: [
    { month: 'Yan', revenue: 32000000 },
    { month: 'Fev', revenue: 28000000 },
    { month: 'Mar', revenue: 35000000 },
    { month: 'Apr', revenue: 38000000 },
    { month: 'May', revenue: 42000000 },
    { month: 'Iyun', revenue: 45000000 },
    { month: 'Iyul', revenue: 51000000 },
    { month: 'Avg', revenue: 48000000 },
    { month: 'Sen', revenue: 39000000 },
    { month: 'Okt', revenue: 44000000 },
    { month: 'Noy', revenue: 42300000 },
  ],
  topProducts: [
    { name: 'Heritage Aviator', sold: 245, revenue: 218050000 },
    { name: 'Windsor Classic', sold: 189, revenue: 236250000 },
    { name: 'Victoria Cat-Eye', sold: 167, revenue: 130260000 },
    { name: 'Monaco Round', sold: 203, revenue: 131950000 },
    { name: 'Oxford Scholar', sold: 156, revenue: 148200000 },
  ],
  categorySales: [
    { category: 'Optik', percentage: 42 },
    { category: 'Quyosh', percentage: 31 },
    { category: 'Fashion', percentage: 15 },
    { category: 'Sport', percentage: 8 },
    { category: 'Bolalar', percentage: 4 },
  ],
  recentOrders: [
    { id: 'OL-1247', customer: 'Aziza K.', total: 890000, status: 'Yetkazildi', date: '2026-11-13' },
    { id: 'OL-1246', customer: 'Bobur T.', total: 1250000, status: 'Yo\'lda', date: '2026-11-12' },
    { id: 'OL-1245', customer: 'Sardor A.', total: 650000, status: 'Tayyorlanmoqda', date: '2026-11-12' },
    { id: 'OL-1244', customer: 'Dilnoza R.', total: 780000, status: 'Yetkazildi', date: '2026-11-11' },
    { id: 'OL-1243', customer: 'Jasur M.', total: 1450000, status: 'Yetkazildi', date: '2026-11-10' },
    { id: 'OL-1242', customer: 'Nodira S.', total: 520000, status: 'Bekor qilindi', date: '2026-11-10' },
  ],
  installmentStats: {
    active: 89,
    totalOwed: 45600000,
    onTime: 94,
    overdue: 6,
  },
};

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [analytics, setAnalytics] = useState(mockAnalytics);

  useEffect(() => {
    const saved = sessionStorage.getItem('optic_luxe_admin');
    if (saved === 'true') setIsAdmin(true);
  }, []);

  const verifyCode = (code) => {
    if (code === ADMIN_CODE) {
      setIsAdmin(true);
      sessionStorage.setItem('optic_luxe_admin', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('optic_luxe_admin');
  };

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        analytics,
        verifyCode,
        logoutAdmin,
        setAnalytics,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
}
