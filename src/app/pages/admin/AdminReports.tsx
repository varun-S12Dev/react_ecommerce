import { TrendingUp, Package, Users, DollarSign, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const salesData = [
  { month: 'Jan', revenue: 45000, orders: 123, customers: 89 },
  { month: 'Feb', revenue: 52000, orders: 145, customers: 102 },
  { month: 'Mar', revenue: 48000, orders: 134, customers: 95 },
  { month: 'Apr', revenue: 61000, orders: 167, customers: 118 },
  { month: 'May', revenue: 55000, orders: 152, customers: 108 },
];

const categoryData = [
  { name: 'Casual', value: 35, color: '#7C3AED' },
  { name: 'Formal', value: 20, color: '#EC4899' },
  { name: 'Party Wear', value: 25, color: '#F97316' },
  { name: 'Seasonal', value: 12, color: '#3B82F6' },
  { name: 'Traditional', value: 8, color: '#10B981' },
];

const topProducts = [
  { name: 'Vibrant Doodle Bomber Jacket', sales: 145, revenue: 362355 },
  { name: 'Rainbow Gradient Statement Coat', sales: 123, revenue: 836277 },
  { name: 'Colorful Fur Coat Ensemble', sales: 98, revenue: 881902 },
  { name: 'Paint Splatter Art Tee', sales: 234, revenue: 303966 },
  { name: 'Urban Streetwear Combo', sales: 167, revenue: 484033 },
];

export const AdminReports = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600">Overview of your store performance</p>
        </div>
        <button className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold hover:bg-[#6D28D9] transition-colors flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            icon: DollarSign,
            label: 'Total Revenue',
            value: '₹2,61,000',
            change: '+18.2%',
            color: '#7C3AED',
          },
          {
            icon: Package,
            label: 'Total Orders',
            value: '721',
            change: '+12.5%',
            color: '#EC4899',
          },
          {
            icon: Users,
            label: 'New Customers',
            value: '512',
            change: '+8.3%',
            color: '#F97316',
          },
          {
            icon: TrendingUp,
            label: 'Avg Order Value',
            value: '₹3,621',
            change: '+5.7%',
            color: '#10B981',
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
          <h2 className="text-lg font-bold mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={3} name="Revenue (₹)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Orders & Customers</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#EC4899" radius={[8, 8, 0, 0]} name="Orders" />
              <Bar dataKey="customers" fill="#F97316" radius={[8, 8, 0, 0]} name="Customers" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h2 className="text-lg font-bold mb-4">Top Selling Products</h2>
          <div className="space-y-4">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <p className="font-semibold text-sm line-clamp-1">{product.name}</p>
                  <p className="text-xs text-gray-600">{product.sales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#7C3AED]">₹{product.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h2 className="text-lg font-bold mb-4">Monthly Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Month</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Revenue</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Orders</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customers</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Avg Order</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {salesData.map((data, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">{data.month}</td>
                  <td className="px-6 py-4 font-bold text-[#7C3AED]">₹{data.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4">{data.orders}</td>
                  <td className="px-6 py-4">{data.customers}</td>
                  <td className="px-6 py-4">₹{Math.round(data.revenue / data.orders).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">
                      +{idx === 0 ? 12 : idx === 1 ? 15 : idx === 2 ? 8 : idx === 3 ? 21 : 14}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
