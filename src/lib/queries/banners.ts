import { supabase } from '../supabaseClient';
import { Banner } from '../../types/banner';

export const getCategoryBanners = async () => {
  const { data, error } = await supabase
    .from('banners')
    .select(`
  id,
  title,
  banner_type,
  image_url,
  target_url,
  gradient_from,
  gradient_to,
  sort_order,
  is_active,
  created_at
`)
    .eq('banner_type', 'category')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  return {
    data: (data || []) as Banner[],
    error,
  };
};