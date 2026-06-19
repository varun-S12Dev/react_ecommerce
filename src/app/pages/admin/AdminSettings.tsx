import { Save, Store, Truck, Mail, CreditCard } from 'lucide-react';
import { useState } from 'react';

export const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'Doodle Arts',
    storeEmail: 'support@doodlearts.com',
    storePhone: '+91 1800-123-4567',
    storeAddress: '123 Fashion Street, Mumbai, India 400001',
    freeShippingThreshold: 999,
    shippingCharge: 99,
    taxRate: 18,
    emailNotifications: true,
    orderNotifications: true,
    paymentGateway: 'stripe',
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-gray-600">Manage your store configuration</p>
        </div>
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold hover:bg-[#6D28D9] transition-colors flex items-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
              <Store className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <h2 className="text-xl font-bold">Store Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Store Name</label>
              <input
                type="text"
                value={settings.storeName}
                onChange={e => setSettings({ ...settings, storeName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                value={settings.storeEmail}
                onChange={e => setSettings({ ...settings, storeEmail: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                value={settings.storePhone}
                onChange={e => setSettings({ ...settings, storePhone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Store Address</label>
              <input
                type="text"
                value={settings.storeAddress}
                onChange={e => setSettings({ ...settings, storeAddress: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center">
              <Truck className="w-5 h-5 text-[#EC4899]" />
            </div>
            <h2 className="text-xl font-bold">Shipping Settings</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Free Shipping Above (₹)</label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={e => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Shipping Charge (₹)</label>
              <input
                type="number"
                value={settings.shippingCharge}
                onChange={e => setSettings({ ...settings, shippingCharge: Number(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRate}
                onChange={e => setSettings({ ...settings, taxRate: Number(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#F97316]" />
            </div>
            <h2 className="text-xl font-bold">Email Settings</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={e => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 accent-[#7C3AED]"
              />
              <div className="flex-1">
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-600">Send email notifications to customers</p>
              </div>
            </label>
            <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={settings.orderNotifications}
                onChange={e => setSettings({ ...settings, orderNotifications: e.target.checked })}
                className="w-5 h-5 accent-[#7C3AED]"
              />
              <div className="flex-1">
                <p className="font-medium">Order Notifications</p>
                <p className="text-sm text-gray-600">Notify customers about order updates</p>
              </div>
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-bold">Payment Settings</h2>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Payment Gateway</label>
            <select
              value={settings.paymentGateway}
              onChange={e => setSettings({ ...settings, paymentGateway: e.target.value })}
              className="w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
            >
              <option value="stripe">Stripe</option>
              <option value="razorpay">Razorpay</option>
              <option value="paypal">PayPal</option>
              <option value="paytm">Paytm</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
