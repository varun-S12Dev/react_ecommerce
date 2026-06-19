import { useState } from 'react';
import { Plus, Edit, Trash2, Tag, Percent } from 'lucide-react';

const mockCoupons = [
  {
    id: '1',
    code: 'FIRST20',
    discount: 20,
    type: 'percentage',
    minOrder: 999,
    maxDiscount: 1000,
    uses: 143,
    maxUses: 500,
    active: true,
    expiryDate: '2026-12-31',
  },
  {
    id: '2',
    code: 'DOODLE10',
    discount: 10,
    type: 'percentage',
    minOrder: 499,
    maxDiscount: 500,
    uses: 287,
    maxUses: 1000,
    active: true,
    expiryDate: '2026-12-31',
  },
  {
    id: '3',
    code: 'SAVE15',
    discount: 15,
    type: 'percentage',
    minOrder: 799,
    maxDiscount: 750,
    uses: 89,
    maxUses: 300,
    active: true,
    expiryDate: '2026-12-31',
  },
];

export const AdminCoupons = () => {
  const [coupons] = useState(mockCoupons);

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Coupons</h1>
          <p className="text-gray-600">{coupons.length} active coupons</p>
        </div>
        <button className="px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-semibold hover:bg-[#6D28D9] transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map(coupon => (
          <div key={coupon.id} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-xl flex items-center justify-center">
                <Tag className="w-6 h-6 text-white" />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                coupon.active
                  ? 'bg-green-50 text-green-700'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {coupon.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl font-bold">{coupon.code}</h3>
              </div>
              <div className="flex items-center gap-2 text-[#7C3AED]">
                <Percent className="w-5 h-5" />
                <span className="text-xl font-bold">{coupon.discount}% OFF</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Min Order</span>
                <span className="font-semibold">₹{coupon.minOrder}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Max Discount</span>
                <span className="font-semibold">₹{coupon.maxDiscount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Uses</span>
                <span className="font-semibold">{coupon.uses} / {coupon.maxUses}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Expiry</span>
                <span className="font-semibold">
                  {new Date(coupon.expiryDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] h-2 rounded-full"
                style={{ width: `${(coupon.uses / coupon.maxUses) * 100}%` }}
              />
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button className="px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
