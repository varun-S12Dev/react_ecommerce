export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export type ProductRating = {
  product_id: string;
  rating: number;
};