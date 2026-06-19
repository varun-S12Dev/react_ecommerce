import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCartItems, removeFromCart, updateCartQuantity } from '../../lib/queries/cart';
import {CartItem} from '../../types/cart';

export const CartPage = () => {
  const {   refreshCartCount, applyCoupon, removeCoupon, appliedCoupon } = useApp();
  const [cart, setCart] = useState<CartItem[]>([]);
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [loading, setLoading] = useState(true);
    const { user } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.products.price * item.quantity, 0);
  const discount = appliedCoupon
    ? appliedCoupon === 'FIRST20'
      ? subtotal * 0.2
      : appliedCoupon === 'DOODLE10'
      ? subtotal * 0.1
      : subtotal * 0.15
    : 0;
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const handleApplyCoupon = () => {
    const success = applyCoupon(couponCode);
    if (success) {
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

const fetchCart = async () => {
  if (!user) return;

  setLoading(true);

  const data = await getCartItems(user.id);

const formatted: CartItem[] = (data || []).map((item: any) => ({
  id: item.id,
  quantity: item.quantity,
  size: item.size,
  color: item.color,
  product_id: item.product_id,
  products: item.products,
}));

  setCart(formatted);

  setLoading(false);
};

const handleQuantityUpdate = async (
  cartId: string,
  quantity: number
) => {
  await updateCartQuantity(cartId, quantity);
if (user) {
  await refreshCartCount(user.id);
}
  fetchCart();
};

const handleRemoveCartItem = async (cartId: string) => {
  await removeFromCart(cartId);
if (user) {
  await refreshCartCount(user.id);
}
  fetchCart();
};

  useEffect(() => {
  fetchCart();
}, [user]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start adding some amazing products!</p>
          <button
            onClick={() => navigate('/collections')}
            className="px-8 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors inline-flex items-center gap-2"
          >
            Browse Collections
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Shopping Cart</h1>
          <p className="text-xl text-white/90">{cart.length} items in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 flex gap-6">
                <img
                  src={item.products.images[0]}
                  alt={item.products.title}
                  className="w-32 h-32 object-cover rounded-xl cursor-pointer"
                  onClick={() => navigate(`/product/${item.products.id}`)}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3
                        onClick={() => navigate(`/product/${item.products.id}`)}
                        className="font-semibold text-lg cursor-pointer hover:text-[#7C3AED]"
                      >
                        {item.products.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Size: {item.size} | Color: {item.color}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveCartItem(item.id)}
                      className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <button
                       onClick={() =>
  handleQuantityUpdate(
    item.id,
    Math.max(1, item.quantity - 1)
  )
}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() =>
  handleQuantityUpdate(
    item.id,
    Math.min(item.products.stock, item.quantity + 1)
  )
}
                        disabled={item.quantity >= item.products.stock}
                        className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#7C3AED]">
                        ₹{item.products.price * item.quantity}
                      </p>
                      {item.products.originalPrice && (
                        <p className="text-sm text-gray-400 line-through">
                          ₹{item.products.originalPrice * item.quantity}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-green-600">🎉 You've unlocked free shipping!</p>
                )}
                {shipping > 0 && subtotal < 999 && (
                  <p className="text-xs text-[#F97316]">
                    Add ₹{999 - subtotal} more for free shipping
                  </p>
                )}
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-[#7C3AED]">₹{total.toFixed(0)}</span>
                </div>
              </div>

              <div className="mb-6">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <span className="text-green-700 font-medium">{appliedCoupon} applied</span>
                    <button
                      onClick={removeCoupon}
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={e => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="Enter coupon code"
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#7C3AED]"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-sm text-red-500">{couponError}</p>}
                    <p className="text-xs text-gray-500 mt-2">
                      Try: FIRST20, DOODLE10, SAVE15
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full px-6 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigate('/collections')}
                className="w-full px-6 py-3 mt-3 text-[#7C3AED] font-medium hover:bg-gray-50 rounded-full transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
