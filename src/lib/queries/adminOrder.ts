import { supabase } from '../supabaseClient';

export const getAdminOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      user_id,
      total_amount,
      status,
      address,
      created_at,
      cancelled_at,
      delivered_at,
      estimated_delivery_at,
      order_items (
        id,
        product_id,
        quantity,
        price,
        size,
        color
      )
    `)
    .order('created_at', { ascending: false });

  return {
    data: data || [],
    error,
  };
};

export const updateOrderStatus = async (
  orderId: string,
  status: string
) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()
    .single();

  return { data, error };
};

export const getAdminOrderById = async (
  orderId: string
) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        products (
          *
        )
      )
    `)
    .eq('id', orderId)
    .single();

  return { data, error };
};