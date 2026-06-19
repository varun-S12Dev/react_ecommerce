export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  gender: 'men' | 'women' | 'kids';
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string;  images: string[]; }[];
  price: number;
  originalPrice?: number;
  discount_price?: number;
  stock: number;
  rating: number;
  reviews: number;
  featured?: boolean;
  trending?: boolean;
  newArrival?: boolean;
   created_at: string;
}

export type DbProduct = {
  id: string;
  title: string;
  description: string;
  category: string;
  gender: 'men' | 'women' | 'kids';
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string;  images: string[]; }[];
  price: number;
  discount_price?: number;
  stock: number;
  is_trending?: boolean;
  is_featured?: boolean;
  created_at: string;
};