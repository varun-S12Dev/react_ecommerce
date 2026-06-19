import { useParams, useNavigate, useLocation  } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Package, MapPin, Truck, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getOrderById, getOrders, cancelOrder  } from '../../lib/queries/orders';
import { toast } from "sonner";


export const OrdersPage = () => {
  const { orderId } = useParams();
const { user } = useApp();
const location = useLocation();
const [orders, setOrders] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [cancelling, setCancelling] = useState(false);
const [showCancelModal, setShowCancelModal] = useState(false);
const [showTrackModal, setShowTrackModal] = useState(false);
const [order, setOrder] = useState<any>(null);
  const navigate = useNavigate();

 useEffect(() => {
  const loadOrders = async () => {
    if (!user) return;

    try {
      const data = await getOrders(user.id);
      setOrders(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadOrders();
}, [user, location.pathname]);

    useEffect(() => {
  const loadOrder = async () => {
    if (!orderId) return;

    try {
      const data = await getOrderById(orderId);
      setOrder(data);
    } catch (err) {
      console.error(err);
    }
  };

  loadOrder();
}, [orderId]);

const handleCancelOrder = async () => {
  if (!orderId || !order) return;

  if (["cancelled", "delivered"].includes(order.status)) {
    toast.error("This order cannot be cancelled");
    return;
  }

  try {
    setCancelling(true);

    const updated = await cancelOrder(orderId);

    if (updated) {
setOrder((prev: any) => ({
  ...prev,
  ...updated,
}));

      toast.success("Order cancelled successfully");
    }

    setShowCancelModal(false);

  } catch (err) {
    console.error(err);
    toast.error("Failed to cancel order. Please try again.");
  } finally {
    setCancelling(false);
  }
};

const Step = ({ icon, title, active, time }: any) => (
  <div className="flex items-start gap-3">
    <div
      className={`w-10 h-10 flex items-center justify-center rounded-full text-lg ${
        active ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
      }`}
    >
      {icon}
    </div>

    <div>
      <p className={`font-semibold ${active ? "text-black" : "text-gray-400"}`}>
        {title}
      </p>

      {time && active && (
        <p className="text-xs text-gray-500">
          {new Date(time).toLocaleString()}
        </p>
      )}
    </div>
  </div>
);
  if (orderId) {

    if (!order) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-semibold mb-4">Order not found</p>
            <button
              onClick={() => navigate('/orders')}
              className="px-6 py-3 bg-[#7C3AED] text-white rounded-full font-semibold"
            >
              View All Orders
            </button>
          </div>
         
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-white">
        {showCancelModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div className="bg-white w-[90%] max-w-md rounded-3xl p-6 shadow-2xl animate-in zoom-in-95">

      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center animate-pulse">
          <span className="text-3xl">⚠️</span>
        </div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-center text-gray-900">
        Cancel this order?
      </h2>

      {/* Message */}
      <p className="text-center text-gray-600 mt-2">
        This action cannot be undone. Your order will be permanently cancelled.
      </p>

      {/* Fun highlight box */}
      <div className="mt-4 bg-red-50 border border-red-100 rounded-xl p-3 text-sm text-red-700 text-center">
        💡 Tip: You may not be able to reorder the same items later if stock runs out.
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => setShowCancelModal(false)}
          className="flex-1 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 font-semibold"
        >
          Keep Order
        </button>

        <button
          onClick={handleCancelOrder}
          disabled={cancelling}
          className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 disabled:opacity-50"
        >
          {cancelling ? "Cancelling..." : "Yes, Cancel"}
        </button>
      </div>

      {/* Small footer line */}
      <p className="text-xs text-gray-400 text-center mt-4">
        We’re sad to see you cancel 😢
      </p>
    </div>
  </div>
)}
 {showTrackModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowTrackModal(false)}
          >
            <div
              className="bg-white w-[92%] max-w-md rounded-3xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >

              {/* CANCELLED STATE */}
              {order.status === "cancelled" ? (
                <div className="text-center">
                  <div className="text-6xl mb-2">💔</div>
                  <h2 className="text-xl font-bold text-red-600">
                    Order Cancelled
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {order.cancelled_at &&
                      new Date(order.cancelled_at).toLocaleString()}
                  </p>

                  <button
                    onClick={() => setShowTrackModal(false)}
                    className="mt-6 w-full py-3 bg-gray-100 rounded-xl"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-center mb-5">
                    📦 Track Order
                  </h2>

                  <div className="space-y-5">

                    <Step
                      icon="🛒"
                      title="Order Placed"
                      active={true}
                      time={order.created_at}
                    />

                    <Step
                      icon="⚙️"
                      title="Processing"
                      active={["processing", "shipped", "delivered"].includes(order.status)}
                    />

                    <Step
                      icon="🚚"
                      title="Shipped"
                      active={["shipped", "delivered"].includes(order.status)}
                    />

                    <Step
                      icon="📦"
                      title="Delivered"
                      active={order.status === "delivered"}
                      time={order.delivered_at}
                    />
                  </div>

                  <button
                    onClick={() => setShowTrackModal(false)}
                    className="mt-6 w-full py-3 bg-[#7C3AED] text-white rounded-xl"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        )}
        <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold text-white mb-4">Order Details</h1>
            <p className="text-xl text-white/90">Order #{order.id}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mb-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-900 mb-2">Order Placed Successfully!</h2>
            <p className="text-green-700">Your order has been received and is being processed.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4">Order Items</h3>
                <div className="space-y-4">
                  {order.order_items.map((item:any, idx:any) => (
                    <div key={idx} className="flex gap-4">
                      <img
                        src={item.products.images[0]}
                        alt={item.products.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.products.title}</h4>
                        <p className="text-sm text-gray-600">
                          Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                        </p>
                        <p className="font-semibold text-[#7C3AED]">₹{item.products.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#7C3AED]" />
                  Delivery Address
                </h3>
                <div className="text-gray-600">
                  <p className="font-semibold text-gray-900">{order.address.name}</p>
                  <p>{order.address.addressLine1}</p>
                  {order.address.addressLine2 && <p>{order.address.addressLine2}</p>}
                  <p>{order.address.city}, {order.address.state} - {order.address.pincode}</p>
                  <p>Phone: {order.address.phone}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Date</span>
                    <span className="font-medium">{new Date(order.orderDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className="font-medium capitalize px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                      {order.status}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-lg">
                    <span>Total Paid</span>
                    <span className="text-[#7C3AED]">₹{Number(order.total_amount).toFixed(0)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button onClick={() => setShowTrackModal(true)} className="w-full px-6 py-3 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors">
                    Track Order
                  </button>
                  <button
                    onClick={() => navigate('/orders')}
                    className="w-full px-6 py-3 border-2 border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition-colors"
                  >
                    View All Orders
                  </button>
                 {["pending"].includes(order?.status?.toLowerCase?.()) && (
  <button
    onClick={() => {
  console.log("CANCEL BUTTON CLICKED");
  setShowCancelModal(true);
}}
    disabled={cancelling}
    className="w-full px-6 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
  >
    {cancelling ? "Cancelling..." : "Cancel Order"}
  </button>
)}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">My Orders</h1>
          <p className="text-xl text-white/90">{orders.length} total orders</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map(order => (
              <div
                key={order.id}
                onClick={() => navigate(`/orders/${order.id}`)}
                className="bg-white border border-gray-200 rounded-2xl p-6 cursor-pointer hover:border-[#7C3AED] hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">Order #{order.order_number}</h3>
                    <p className="text-sm text-gray-600">
                      Placed on {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold capitalize">
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {order.order_items?.map((item:any, idx:number) => (
                    <img
                      key={idx}
                      src={item.products.images[0]}
                      alt={item.products.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  ))}
                  {order.order_items.length > 4 && (
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 font-semibold">
                      +{order.order_items.length - 4}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-sm text-gray-600">{order.order_items.length} items</p>
                  <p className="text-xl font-bold text-[#7C3AED]">₹{Number(order.total_amount).toFixed(0)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">No orders yet</h2>
            <p className="text-gray-600 mb-8">Start shopping and your orders will appear here!</p>
            <button
              onClick={() => navigate('/collections')}
              className="px-8 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors"
            >
              Browse Collections
            </button>
          </div>
        )}
      </div>
      
    </div>
  );
};
