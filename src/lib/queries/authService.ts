import { supabase } from '../supabaseClient';

export interface SignUpPayload {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}

export const signUpUser = async ({
  fullName,
  email,
  phone,
  password,
}: SignUpPayload) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone: phone,
      },
    },
  });

  if (error) throw error;

  if (!data.user) {
    throw new Error("Signup failed");
  }

  return data.user;
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) throw error;

  if (!data.user) {
    throw new Error("Login failed: user not returned");
  }

  return data.user;
};

export const getUserProfile = async (
  userId: string
) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    throw error;
  }

  return data;
};