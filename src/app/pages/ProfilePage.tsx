import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, Package, Heart, MapPin, Settings, LogOut } from 'lucide-react';
import { getOrders } from '../../lib/queries/orders';
import { useState, useEffect } from 'react';

export const ProfilePage = () => {
  const { user, setUser, wishlist } = useApp();
  const navigate = useNavigate();
  const [dbOrders, setDbOrders] = useState<any[]>([]);
const [loadingOrders, setLoadingOrders] = useState(true);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  useEffect(() => {
  const loadOrders = async () => {
    if (!user) return;

    try {
      setLoadingOrders(true);

      const data = await getOrders(user.id);

      // remove cancelled orders (as you wanted earlier)
      const activeOrders = (data || []).filter(
        (o: any) => o.status !== "cancelled"
      );

      setDbOrders(activeOrders);
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setLoadingOrders(false);
    }
  };

  loadOrders();
}, [user]);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-[#7C3AED]" />
            </div>
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">{user.name}</h1>
              <p className="text-xl text-white/90">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Package, label: 'Orders', value: dbOrders.length, color: '#7C3AED', path: '/orders' },
            { icon: Heart, label: 'Wishlist', value: wishlist.length, color: '#EC4899', path: '/wishlist' },
            // { icon: MapPin, label: 'Addresses', value: user.addresses.length, color: '#F97316', path: '/profile?tab=addresses' },
            // { icon: Settings, label: 'Settings', value: null, color: '#6B7280', path: '/profile?tab=settings' },
          ].map(({ icon: Icon, label, value, color, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all group"
            >
              <Icon className="w-8 h-8 mb-3 transition-all" style={{ color }} />
              <h3 className="font-semibold text-lg mb-1">{label}</h3>
              {value !== null && <p className="text-2xl font-bold" style={{ color }}>{value}</p>}
            </button>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
          {dbOrders.length > 0 ? (
            <div className="space-y-4">
              {dbOrders.slice(0, 3).map(order => (
                <div
                  key={order.id}
                  onClick={() => navigate(`/orders/${order.id}`)}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-[#7C3AED] transition-colors"
                >
                  <div>
                    <p className="font-semibold">Order #{order.order_number}</p>
                    <p className="text-sm text-gray-600">{order.order_items?.length || 0} items</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#7C3AED]">₹{Number(order.total_amount || 0).toFixed(0)}</p>
                    <p className="text-sm text-gray-600 capitalize">{order.status}</p>
                  </div>
                </div>
              ))}
              <button
                onClick={() => navigate('/orders')}
                className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
              >
                View All Orders
              </button>
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No orders yet</p>
              <button
                onClick={() => navigate('/collections')}
                className="px-6 py-3 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
          <div className="space-y-4">
            {/* <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <span className="font-medium">Edit Profile</span>
              <User className="w-5 h-5 text-gray-400" />
            </button> */}
            {/* <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <span className="font-medium">Manage Addresses</span>
              <MapPin className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <span className="font-medium">Settings</span>
              <Settings className="w-5 h-5 text-gray-400" />
            </button> */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-4 border border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors"
            >
              <span className="font-medium">Logout</span>
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
