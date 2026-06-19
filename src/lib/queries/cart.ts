import { supabase } from '../supabaseClient';
import {AddToCartParams} from '../../types/cart';

export const addToCart = async ({
  userId,
  productId,
  size,
  color,
  quantity = 1,
}: AddToCartParams) => {
  // check if item already exists
  const { data: existing, error: findError } = await supabase
    .from("cart")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .eq("size", size ?? null)
    .eq("color", color ?? null)
    .maybeSingle();

  if (findError) throw findError;

  if (existing) {
    // update quantity
    const { data, error } = await supabase
      .from("cart")
      .update({
        quantity: (existing.quantity || 1) + quantity,
      })
      .eq("id", existing.id)
      .select();

    if (error) throw error;
    return data;
  }

  // insert new item
  const { data, error } = await supabase
    .from("cart")
    .insert({
      user_id: userId,
      product_id: productId,
      size,
      color,
      quantity,
    })
    .select();

  if (error) throw error;
  return data;
};

export const getCartItems = async (userId: string) => {
  const { data, error } = await supabase
    .from("cart")
    .select(`
      id,
      quantity,
      size,
      color,
      product_id,
      products:products (*)
    `)
    .eq("user_id", userId);

  if (error) throw error;
  return data;
};

export const updateCartQuantity = async (
  cartId: string,
  quantity: number
) => {
  const { data, error } = await supabase
    .from("cart")
    .update({ quantity })
    .eq("id", cartId)
    .select();

  if (error) throw error;
  return data;
};

export const removeFromCart = async (cartId: string) => {
  const { error } = await supabase
    .from("cart")
    .delete()
    .eq("id", cartId);

  if (error) throw error;
};

export const clearCart = async (userId: string) => {
  const { error } = await supabase
    .from("cart")
    .delete()
    .eq("user_id", userId);

  if (error) throw error;
};