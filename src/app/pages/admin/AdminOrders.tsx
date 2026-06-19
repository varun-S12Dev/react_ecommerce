import { useState, useEffect } from 'react';
import { Search, Eye, Package, MapPin } from 'lucide-react';
// import { useApp } from '../../context/AppContext';
import { getAdminOrders, updateOrderStatus, getAdminOrderById } from '../../../lib/queries/adminOrder';



export const AdminOrders = () => {
  // const { orders } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [activeStatusOrder, setActiveStatusOrder] = useState<string | null>(null);
const [rejectOrderId, setRejectOrderId] = useState<string | null>(null);
  // const [rejectOrderId, setRejectOrderId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
const [orders, setOrders] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

// const [searchQuery, setSearchQuery] = useState('');
const [activeFilter, setActiveFilter] = useState('all');

const filteredOrders = orders.filter(order => {
  const matchesSearch =
    order.order_number
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
    order.id?.toLowerCase().includes(searchQuery.toLowerCase());

  const matchesStatus =
    activeFilter === 'all' || order.status === activeFilter;

  return matchesSearch && matchesStatus;
});


  // const filteredOrders = orders.filter(order => {
  //   const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
  //   const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
  //   return matchesSearch && matchesStatus;
  // });
  const fetchOrders = async () => {
  setLoading(true);

  const { data, error } = await getAdminOrders();



  if (!error) {
    setOrders(data || []);
  }

  setLoading(false);
};

const handleViewOrder = async (orderId: string) => {
  const { data } = await getAdminOrderById(orderId);

  if (data) {
    setSelectedOrder(data);
  }
};

const getStatusDot = (status: string) => {
  switch (status) {
    case 'pending': return 'bg-yellow-400';
    case 'processing': return 'bg-blue-500';
    case 'shipped': return 'bg-purple-500';
    case 'delivered': return 'bg-green-500';
    case 'cancelled': return 'bg-red-500';
    default: return 'bg-gray-400';
  }
};

  const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-700';
    case 'processing':
      return 'bg-blue-100 text-blue-700';
    case 'shipped':
      return 'bg-purple-100 text-purple-700';
    case 'delivered':
      return 'bg-green-100 text-green-700';
    case 'cancelled':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};
useEffect(() => {
  fetchOrders();
}, []);
useEffect(() => {
  const handleClickOutside = () => {
    setActiveStatusOrder(null);
  };

  window.addEventListener('click', handleClickOutside);

  return () => {
    window.removeEventListener('click', handleClickOutside);
  };
}, []);

const handleStatusChange = async (orderId: string, status: string) => {
  const { error } = await updateOrderStatus(orderId, status);

  if (!error) {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }
};


  return (
    <div>
{rejectOrderId && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">

      <h2 className="text-lg font-semibold mb-2">
        Reject Order?
      </h2>

      <p className="text-sm text-gray-600 mb-4">
        This will cancel the order. Are you sure?
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setRejectOrderId(null)}
          className="px-4 py-2 text-sm bg-gray-100 rounded-lg"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            await handleStatusChange(rejectOrderId, 'rejected');
            setRejectOrderId(null);
          }}
          className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg"
        >
          Yes, Reject
        </button>
      </div>

    </div>
  </div>
)}
{selectedOrder && (
  <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

    <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#7C3AED] via-purple-500 to-pink-500 p-8 text-white relative">

        <button
          onClick={() => setSelectedOrder(null)}
          className="absolute right-5 top-5 w-10 h-10 bg-white/20 rounded-full hover:bg-white/30"
        >
          ✕
        </button>

        <div>
          <h2 className="text-3xl font-bold">
            Order #{selectedOrder.order_number}
          </h2>

          <p className="mt-2 text-white/80">
            {new Date(
              selectedOrder.created_at
            ).toLocaleString()}
          </p>

          <div className="mt-4">
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                selectedOrder.status
              )}`}
            >
             {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-8">

        <div className="grid lg:grid-cols-3 gap-6">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-4">

            <h3 className="text-xl font-bold">
              Ordered Products
            </h3>

            {selectedOrder.order_items.map(
              (item: any) => (
                <div
                  key={item.id}
                  className="border rounded-2xl p-5 flex gap-5"
                >
                  <img
                    src={
                      item.products.images?.[0]
                    }
                    alt={item.products.title}
                    className="w-28 h-28 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h4 className="font-bold text-lg">
                      {item.products.title}
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      Size: {item.size}
                    </p>

                    <p className="text-sm text-gray-500">
                      Color: {item.color}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>

                    <div className="mt-3">
                      <span className="text-2xl font-bold text-[#7C3AED]">
                        ₹{item.price}
                      </span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* RIGHT */}
          <div className="space-y-4">

            {/* CUSTOMER */}
            <div className="border rounded-2xl p-5">
              <h3 className="font-bold mb-4">
                Customer Details
              </h3>

              <p className="font-semibold">
                {selectedOrder.address.name}
              </p>

              <p className="text-gray-500">
                {selectedOrder.address.phone}
              </p>
            </div>

            {/* ADDRESS */}
            <div className="border rounded-2xl p-5">
              <h3 className="font-bold mb-4">
                Delivery Address
              </h3>

              <p className="text-gray-600">
                {selectedOrder.address.addressLine1}
              </p>

              {selectedOrder.address.addressLine2 && (
                <p className="text-gray-600">
                  {
                    selectedOrder.address
                      .addressLine2
                  }
                </p>
              )}

              <p className="text-gray-600">
                {selectedOrder.address.city}
              </p>

              <p className="text-gray-600">
                {selectedOrder.address.state}
              </p>

              <p className="text-gray-600">
                {selectedOrder.address.pincode}
              </p>
            </div>

            {/* SUMMARY */}
            <div className="border rounded-2xl p-5 bg-gray-50">

              <h3 className="font-bold mb-4">
                Order Summary
              </h3>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Total Items</span>

                  <span>
                    {selectedOrder.order_items.reduce(
                      (sum: number,
                       item: any) =>
                        sum + item.quantity,
                      0
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Products</span>

                  <span>
                    {
                      selectedOrder.order_items
                        .length
                    }
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between">

                  <span className="font-bold">
                    Grand Total
                  </span>

                  <span className="font-bold text-2xl text-[#7C3AED]">
                    ₹
                    {Number(
                      selectedOrder.total_amount
                    ).toFixed(0)}
                  </span>
                </div>
              </div>
            </div>

            {/* DELIVERY */}
       {selectedOrder.estimated_delivery_at &&
  !['cancelled', 'rejected'].includes(
    selectedOrder.status?.toLowerCase()
  ) && (
    <div className="border rounded-2xl p-5">
      <h3 className="font-bold mb-2">
        Estimated Delivery
      </h3>

      <p className="text-green-600 font-medium">
        {new Date(
          selectedOrder.estimated_delivery_at
        ).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </p>
    </div>
)}
          </div>

        </div>
      </div>
    </div>
  </div>
)}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-gray-600">{orders.length} total orders</p>
        </div>
      </div>

 <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6">
  <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">

    {/* LEFT: SEARCH (FULL FLEX) */}
    <div className="flex items-center gap-2 flex-1 bg-gray-50 px-4 py-2 rounded-xl border">
      <Search className="w-4 h-4 text-gray-400" />

      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search by Order ID or Order Number..."
        className="w-full bg-transparent outline-none text-sm"
      />
    </div>

    {/* RIGHT: FILTER + ACTIVE STATE */}
    <div className="flex items-center gap-3 md:justify-end w-full md:w-auto">

      {/* ACTIVE FILTER BADGE */}
      <div className="hidden md:flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-gray-50 border text-gray-600">
        <span className={`w-2 h-2 rounded-full ${getStatusDot(activeFilter)}`} />
        <span className="capitalize">
          {activeFilter === 'all' ? 'All Orders' : activeFilter}
        </span>
      </div>

      {/* FILTER BUTTON */}
      <div className="relative">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#7C3AED] to-purple-500 text-white rounded-xl text-sm shadow-md hover:shadow-lg transition"
        >
          <Package className="w-4 h-4" />
          Filter
        </button>

        {/* DROPDOWN */}
        {showFilters && (
          <div className="absolute right-0 mt-3 bg-white border rounded-xl shadow-xl p-2 z-50 w-52">
            {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => {
                  setActiveFilter(status);
                  setShowFilters(false);
                }}
                className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-gray-50
                  ${activeFilter === status ? 'bg-purple-50 text-[#7C3AED]' : ''}
                `}
              >
                <span className={`w-2 h-2 rounded-full ${getStatusDot(status)}`} />
                {status.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
</div>

      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <div key={order.id}  onClick={() => handleViewOrder(order.id)} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-bold">Order #{order.order_number}</h3>
                    <p className="text-sm text-gray-600">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
<div className="flex items-center gap-3 relative">

  {/* STATUS TEXT */}
<span
  className={`text-sm px-2 py-1 rounded-full ${getStatusColor(order.status)}`}
>
    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
</span>

  {/* CHANGE STATUS BUTTON */}
  {order.status !== 'cancelled' && (
  <div className="relative">
    <button
      onClick={(e) => {
        e.stopPropagation();
        setActiveStatusOrder(
          activeStatusOrder === order.id ? null : order.id
        );
      }}
     className="px-3 py-1 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg text-sm font-medium"
    >
      Change Status
    </button>

    {/* STATUS MENU */}
    {activeStatusOrder === order.id && (
      <div className="absolute left-0 mt-2 bg-white border rounded-lg shadow-lg z-50 w-44">
        {['pending', 'processing', 'shipped', 'delivered'].map(
          (status) => (
            <button
              key={status}
              onClick={() => {
                handleStatusChange(order.id, status);
                setActiveStatusOrder(null);
              }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 capitalize"
            >
              {status}
            </button>
          )
        )}
      </div>
    )}
  </div>
  )}

  {/* REJECT BUTTON */}
  {order.status !== 'delivered' && order.status !== 'cancelled' && order.status !== 'rejected' && (
    <button
      onClick={() => setRejectOrderId(order.id)}
      className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600"
    >
      Reject
    </button>
  )}
</div>
                  {/* <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Eye className="w-5 h-5 text-gray-600" />
                  </button> */}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Customer</p>
                  <p className="font-semibold">{order.address.name}</p>
                  <p className="text-sm text-gray-600">{order.address.phone}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Items</p>
                  <p className="font-semibold">{order.order_items.length} products</p>
                  <p className="text-sm text-gray-600">
                    {order.order_items.reduce((sum: any, item: any) => sum + item.quantity, 0)} total items
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-[#7C3AED]">₹{Number(order.total_amount).toFixed(0)}</p>
                </div>
              </div>

              <div className="flex items-start gap-2 p-4 bg-gray-50 rounded-xl">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">Delivery Address</p>
                  <p className="text-sm text-gray-600">
                    {order.address.addressLine1}, {order.address.addressLine2 && `${order.address.addressLine2}, `}
                    {order.address.city}, {order.address.state} - {order.address.pincode}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl font-semibold text-gray-400">No orders found</p>
          </div>
        )}
      </div>
    </div>
  );
};
