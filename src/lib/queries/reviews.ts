import { supabase } from '../supabaseClient';
import { Review } from '../../types/review';

export const getHomepageReviews = async () => {
  const { data, error } = await supabase
    .from('reviews')
    .select(`
      id,
      user_name,
      rating,
      comment,
      created_at
    `)
    .order('created_at', { ascending: false })
    .limit(3);

  return {
    data: (data || []) as Review[],
    error,
  };
};