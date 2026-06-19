import { useState } from 'react';
import { useNavigate, useLocation, Routes, Route } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  BarChart3,
  Settings,
  Menu,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  AlertTriangle,
} from 'lucide-react';
import { Logo } from '../..//components/Logo';
import { mockProducts } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AdminProducts } from './AdminProducts';
import { AdminOrders } from './AdminOrders';
import { AdminCustomers } from './AdminCustomers';
import { AdminCoupons } from './AdminCoupons';
import { AdminReports } from './AdminReports';
import { AdminSettings } from './AdminSettings';

const AdminSidebar = ({ isMobileOpen, setIsMobileOpen }: any) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: Tag, label: 'Coupons', path: '/admin/coupons' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <>
      {/* <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform lg:transform-none ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}> */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6 border-b border-gray-200">
          <Logo size="sm" />
          <p className="text-xs text-gray-500 mt-2">Admin Panel</p>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map(({ icon: Icon, label, path }) => (
            <button
              key={path}
              onClick={() => {
                navigate(path);
                setIsMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                location.pathname === path
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </nav>
      </aside>
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}
    </>
  );
};

const AdminDashboardHome = () => {
  const { orders } = useApp();
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const totalProducts = mockProducts.length;
  const lowStockProducts = mockProducts.filter(p => p.stock < 20).length;

  const salesData = [
    { month: 'Jan', sales: 45000 },
    { month: 'Feb', sales: 52000 },
    { month: 'Mar', sales: 48000 },
    { month: 'Apr', sales: 61000 },
    { month: 'May', sales: 55000 },
  ];

  const categoryData = [
    { category: 'Casual', count: 8 },
    { category: 'Formal', count: 3 },
    { category: 'Party Wear', count: 5 },
    { category: 'Seasonal', count: 2 },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            icon: DollarSign,
            label: 'Total Revenue',
            value: `₹${totalRevenue.toFixed(0)}`,
            change: '+12.5%',
            color: '#7C3AED',
          },
          {
            icon: ShoppingCart,
            label: 'Total Orders',
            value: totalOrders,
            change: '+8.2%',
            color: '#EC4899',
          },
          {
            icon: ShoppingBag,
            label: 'Total Products',
            value: totalProducts,
            change: '+5 new',
            color: '#F97316',
          },
          {
            icon: AlertTriangle,
            label: 'Low Stock Alert',
            value: lowStockProducts,
            change: 'Need attention',
            color: '#EF4444',
          },
        ].map(({ icon: Icon, label, value, change, color }) => (
          <div key={label} className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                <Icon className="w-6 h-6" style={{ color }} />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Sales Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#7C3AED" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Products by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip />
              <Bar dataKey="count" fill="#EC4899" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-semibold text-sm">#{order.id}</p>
                  <p className="text-xs text-gray-600">{order.items.length} items</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#7C3AED]">₹{order.total.toFixed(0)}</p>
                  <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full capitalize">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Low Stock Products</h2>
          <div className="space-y-3">
            {mockProducts
              .filter(p => p.stock < 20)
              .slice(0, 5)
              .map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-10 h-10 object-cover rounded-lg"
                    />
                    <div>
                      <p className="font-semibold text-sm line-clamp-1">{product.title}</p>
                      <p className="text-xs text-gray-600">Stock: {product.stock}</p>
                    </div>
                  </div>
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminDashboard = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname === '/admin') return 'Dashboard';
    if (location.pathname === '/admin/products') return 'Products';
    if (location.pathname === '/admin/orders') return 'Orders';
    if (location.pathname === '/admin/customers') return 'Customers';
    if (location.pathname === '/admin/coupons') return 'Coupons';
    if (location.pathname === '/admin/reports') return 'Reports';
    if (location.pathname === '/admin/settings') return 'Settings';
    return 'Dashboard';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <main className="flex-1">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold">{getPageTitle()}</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.location.href = '/'}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                View Store
              </button>
            </div>
          </div>
        </header>

        <div className="p-6">
          <Routes>
            <Route path="/" element={<AdminDashboardHome />} />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/customers" element={<AdminCustomers />} />
            <Route path="/coupons" element={<AdminCoupons />} />
            <Route path="/reports" element={<AdminReports />} />
            <Route path="/settings" element={<AdminSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};
