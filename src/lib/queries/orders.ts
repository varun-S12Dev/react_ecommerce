// import { supabase } from '../supabaseClient';

// export const createOrder = async ({
//   userId,
//   totalAmount,
//   address,
// }: {
//   userId: string;
//   totalAmount: number;
//   address: {
//     name: string;
//     phone: string;
//     addressLine1: string;
//     addressLine2?: string;
//     city: string;
//     state: string;
//     pincode: string;
//   };
// }) => {
// const { data, error } = await supabase
//   .from("orders")
//   .insert({
//     user_id: userId,
//     total_amount: totalAmount,
//     status: "pending",
//     address,
//   })
//   .select()
//   .single();

//   if (error) throw error;

//   return data;
// };

// export const createOrderItems = async (
//   orderId: string,
//   cart: any[]
// ) => {
//   const items = cart.map(item => ({
//     order_id: orderId,
//     product_id: item.product_id,
//     quantity: item.quantity,
//     price: item.products.price,
//     size: item.size,
//     color: item.color,
//   }));

//   const { error } = await supabase
//     .from('order_items')
//     .insert(items);

//   if (error) throw error;
// };

// export const getOrders = async (userId: string) => {
//   const { data, error } = await supabase
//     .from("orders")
//     .select(`
//       *,
//       order_items (
//         *,
//         products (*)
//       )
//     `)
//     .eq("user_id", userId)
//     .order("created_at", { ascending: false });

//   if (error) throw error;

//   return data;
// };

// export const getOrderById = async (
//   orderId: string
// ) => {
//   const { data, error } = await supabase
//     .from("orders")
//     .select(`
//       *,
//       order_items (
//         *,
//         products (*)
//       )
//     `)
//     .eq("id", orderId)
//     .single();

//   if (error) throw error;

//   return data;
// };

// export const cancelOrder = async (orderId: string) => {
//   const { data, error } = await supabase
//     .from('orders')
//     .update({
//       status: 'cancelled',
//       cancelled_at: new Date().toISOString(), // optional but recommended
//     })
//     .eq('id', orderId)
//     .in('status', ['pending', 'processing']) // prevent cancel after shipping/delivery
//     .select()
//     .single();

//   if (error) throw error;

//   return data;
// };

import { supabase } from '../supabaseClient';

/* -----------------------------
   CREATE ORDER
------------------------------*/
export const createOrder = async ({
  userId,
  totalAmount,
  address,
}: {
  userId: string;
  totalAmount: number;
  address: {
    name: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
}) => {
  // Estimated delivery: +3 days (you can change logic later)
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      total_amount: totalAmount,
      status: "pending",
      address,
      estimated_delivery_at: estimatedDelivery.toISOString(),
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};


/* -----------------------------
   CREATE ORDER ITEMS
------------------------------*/
export const createOrderItems = async (
  orderId: string,
  cart: any[]
) => {
  const items = cart.map((item) => ({
    order_id: orderId,
    product_id: item.product_id,
    quantity: item.quantity,
    price: item.products.price,
    size: item.size,
    color: item.color,
  }));

  const { error } = await supabase
    .from('order_items')
    .insert(items);

  if (error) throw error;
};


/* -----------------------------
   GET ALL ORDERS
------------------------------*/
export const getOrders = async (userId: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};


/* -----------------------------
   GET SINGLE ORDER
------------------------------*/
export const getOrderById = async (orderId: string) => {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .eq("id", orderId)
    .single();

  if (error) throw error;

  return data;
};


/* -----------------------------
   CANCEL ORDER
------------------------------*/
export const cancelOrder = async (orderId: string) => {
  // 1. check order first
  const { data: order, error: fetchError } = await supabase
    .from('orders')
    .select('status')
    .eq('id', orderId)
    .single();

  if (fetchError) throw fetchError;

  if (!['pending', 'processing'].includes(order.status)) {
    throw new Error("Order cannot be cancelled");
  }

  // 2. update
  const { data, error } = await supabase
    .from('orders')
    .update({
      status: 'cancelled',
      cancelled_at: new Date().toISOString(),
    })
    .eq('id', orderId)
    .select()
    .single();

  if (error) throw error;

  return data;
};