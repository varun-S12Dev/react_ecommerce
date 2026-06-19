import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CreditCard, Wallet, Building, Banknote  } from 'lucide-react';
import { getCartItems, clearCart } from '../../lib/queries/cart';
import { CartItem } from '../../types/cart';
import { createOrder, createOrderItems } from '../../lib/queries/orders';
import { toast } from 'sonner';

export const CheckoutPage = () => {
  // console.log("hhhhhhhhhhhhhhhhhhhhhhhh");
  const { user,refreshCartCount, addOrder, appliedCoupon } = useApp();
  const [cart, setCart] = useState<CartItem[]>([]);
const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [step, setStep] = useState(user ? 1 : 0);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  });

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

  // useEffect(() => {
  //   if (!user) {
  //     navigate('/login');
  //   }
  // }, [user, navigate]);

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

useEffect(() => {
  fetchCart();
}, [user]);

useEffect(() => {
  if (!loading && cart.length === 0) {
    navigate('/cart');
  }
}, [cart, loading, navigate]);
  
const handlePlaceOrder = async () => {
  try {
    if (!user) return;

    const fullAddress = `
${address.name},
${address.phone},
${address.addressLine1},
${address.addressLine2},
${address.city},
${address.state},
${address.pincode}
    `.trim();

    const order = await createOrder({
  userId: user.id,
  totalAmount: total,
  address,
});

    await createOrderItems(
      order.id,
      cart
    );

    await clearCart(user.id);

    await refreshCartCount(user.id);
    toast.success('Order placed successfully!');
    navigate(`/orders/${order.id}`);
  }catch (error: any) {
  console.error('Place order error:', error);

  toast.error(
    error?.message || 'Something went wrong while placing the order.'
  );
}
};

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Checkout</h1>
          <div className="flex gap-4 text-white/90">
            {['Address', 'Payment', 'Review'].map((s, idx) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                  step >= idx + 1 ? 'bg-white text-[#7C3AED]' : 'bg-white/20'
                }`}>
                  {idx + 1}
                </div>
                <span className={step >= idx + 1 ? 'font-semibold' : 'opacity-60'}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Delivery Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        value={address.name}
                        onChange={e => setAddress({ ...address, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={address.phone}
                        onChange={e => setAddress({ ...address, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Address Line 1 *</label>
                    <input
                      type="text"
                      value={address.addressLine1}
                      onChange={e => setAddress({ ...address, addressLine1: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                      placeholder="House No., Building Name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Address Line 2</label>
                    <input
                      type="text"
                      value={address.addressLine2}
                      onChange={e => setAddress({ ...address, addressLine2: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                      placeholder="Road Name, Area, Colony"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">City *</label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={e => setAddress({ ...address, city: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">State *</label>
                      <input
                        type="text"
                        value={address.state}
                        onChange={e => setAddress({ ...address, state: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Pincode *</label>
                      <input
                        type="text"
                        value={address.pincode}
                        onChange={e => setAddress({ ...address, pincode: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7C3AED]"
                        required
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!address.name || !address.phone || !address.addressLine1 || !address.city || !address.state || !address.pincode}
                    className="w-full px-6 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4 mb-6">
                  {[
                    // { id: 'card', icon: CreditCard, label: 'Credit/Debit Card' },
                    // { id: 'upi', icon: Wallet, label: 'UPI' },
                    // { id: 'netbanking', icon: Building, label: 'Net Banking' },
                    { id: 'cod', icon: Banknote, label: 'Cash on Delivery' },
                  ].map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      onClick={() => setPaymentMethod(id)}
                      className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === id
                          ? 'border-[#7C3AED] bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${paymentMethod === id ? 'text-[#7C3AED]' : 'text-gray-400'}`} />
                      <span className={`font-medium ${paymentMethod === id ? 'text-[#7C3AED]' : ''}`}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 px-6 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold mb-4">Delivery Address</h2>
                  <div className="text-gray-600">
                    <p className="font-semibold text-gray-900">{address.name}</p>
                    <p>{address.addressLine1}</p>
                    {address.addressLine2 && <p>{address.addressLine2}</p>}
                    <p>{address.city}, {address.state} - {address.pincode}</p>
                    <p>Phone: {address.phone}</p>
                  </div>
                  <button onClick={() => setStep(1)} className="mt-4 text-[#7C3AED] font-medium hover:underline">
                    Change Address
                  </button>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold mb-4">Order Items</h2>
                  <div className="space-y-4">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex gap-4">
                        <img
                          src={item.products.images[0]}
                          alt={item.products.title}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.products.title}</h3>
                          <p className="text-sm text-gray-600">
                            Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                          </p>
                          <p className="font-semibold text-[#7C3AED]">₹{item.products.price * item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-full font-semibold hover:scale-[1.02] transition-transform"
                  >
                    Place Order - ₹{total.toFixed(0)}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{discount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-[#7C3AED]">₹{total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
