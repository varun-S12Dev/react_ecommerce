import { supabase } from "../supabaseClient";

/* =====================================================
   🔐 CHECK CURRENT USER IS ADMIN
   (NO NEED TO PASS userId FROM UI)
===================================================== */
export const checkIsAdmin = async () => {
  try {
    // 1. get current logged-in user
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    // 2. check admin table
    const { data, error } = await supabase
  .from('admin')
  .select('id')
  .eq('user_id', user.id)
  .maybeSingle();

    if (error) return null;

    return data;
  } catch (err) {
    console.error("checkIsAdmin error:", err);
    return null;
  }
};


/* =====================================================
   📦 ADMIN: GET ALL ORDERS
===================================================== */
export const getAllOrdersAdmin = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};


/* =====================================================
   📊 ADMIN: GET ORDER BY ID
===================================================== */
export const getOrderByIdAdmin = async (orderId: string) => {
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


/* =====================================================
   🚚 ADMIN: UPDATE ORDER STATUS
===================================================== */
export const updateOrderStatus = async (
  orderId: string,
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
) => {
  const payload: any = {
    status,
  };

  if (status === "delivered") {
    payload.delivered_at = new Date().toISOString();
  }

  if (status === "cancelled") {
    payload.cancelled_at = new Date().toISOString();
  }

  const { data, error } = await supabase
    .from("orders")
    .update(payload)
    .eq("id", orderId)
    .select()
    .single();

  if (error) throw error;

  return data;
};


/* =====================================================
   📈 ADMIN: DASHBOARD STATS (OPTIONAL BUT USEFUL)
===================================================== */
export const getAdminStats = async () => {
  const { data: orders, error } = await supabase
    .from("orders")
    .select("id, total_amount, status");

  if (error) throw error;

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total_amount || 0),
    0
  );

  const pendingOrders = orders.filter(o => o.status === "pending").length;
  const processingOrders = orders.filter(o => o.status === "processing").length;
  const deliveredOrders = orders.filter(o => o.status === "delivered").length;
  const cancelledOrders = orders.filter(o => o.status === "cancelled").length;

  return {
    totalOrders,
    totalRevenue,
    pendingOrders,
    processingOrders,
    deliveredOrders,
    cancelledOrders,
  };
};

export const adminLogin = async (email: string) => {
  // 1. login user
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: 'admin-login-only', // keep or replace with real password later
  });

  if (error) throw error;

  const user = data.user;
  if (!user) throw new Error('Login failed');

  // 2. check admin table
  const { data: admin, error: adminError } = await supabase
    .from('admin')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (adminError) throw adminError;

  if (!admin) {
    throw new Error('Access denied: not an admin');
  }

  return user;
};

export const registerAdmin = async (email: string) => {
  const { data, error } = await supabase
    .from("admins")
    .insert({
      email,
      name: "Admin",
    });

  if (error) throw error;

  return data;
};