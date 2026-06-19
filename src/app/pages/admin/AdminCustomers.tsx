import { Search, Eye, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

const mockCustomers = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    orders: 5,
    totalSpent: 15690,
    joinedDate: '2026-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Rahul Verma',
    email: 'rahul.v@email.com',
    phone: '+91 98765 43211',
    orders: 3,
    totalSpent: 8999,
    joinedDate: '2026-02-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Anjali Mehta',
    email: 'anjali.mehta@email.com',
    phone: '+91 98765 43212',
    orders: 8,
    totalSpent: 24500,
    joinedDate: '2025-12-10',
    status: 'active',
  },
  {
    id: '4',
    name: 'Arjun Singh',
    email: 'arjun.singh@email.com',
    phone: '+91 98765 43213',
    orders: 2,
    totalSpent: 5499,
    joinedDate: '2026-03-05',
    status: 'active',
  },
  {
    id: '5',
    name: 'Sneha Patel',
    email: 'sneha.p@email.com',
    phone: '+91 98765 43214',
    orders: 6,
    totalSpent: 18999,
    joinedDate: '2026-01-28',
    status: 'active',
  },
];

export const AdminCustomers = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-gray-600">{mockCustomers.length} total customers</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search customers by name or email..."
            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Contact</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Orders</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Total Spent</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Joined</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredCustomers.map(customer => (
                <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-full flex items-center justify-center text-white font-semibold">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{customer.name}</p>
                        <span className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                          {customer.status}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{customer.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-lg">{customer.orders}</p>
                    <p className="text-xs text-gray-500">orders</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-[#7C3AED] text-lg">₹{customer.totalSpent.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">
                      {new Date(customer.joinedDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <Mail className="w-6 h-6 text-[#7C3AED]" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Customers</p>
          <p className="text-3xl font-bold">{mockCustomers.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center mb-4">
            <Phone className="w-6 h-6 text-[#EC4899]" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Average Orders</p>
          <p className="text-3xl font-bold">
            {(mockCustomers.reduce((sum, c) => sum + c.orders, 0) / mockCustomers.length).toFixed(1)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
            <Eye className="w-6 h-6 text-[#F97316]" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold">
            ₹{mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};
