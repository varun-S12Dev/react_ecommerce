import { supabase } from '../supabaseClient';

export const subscribeToNewsletter = async (email: string) => {
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email });

  return {
    error,
  };
};