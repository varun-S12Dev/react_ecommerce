export type CartItem = {
  id: string;
  quantity: number;
  size: string;
  color: string;
  product_id: string;
  products: {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    images: string[];
    stock: number;
  };
};

export type AddToCartParams = {
  userId: string;
  productId: string;
  size?: string;
  color?: string;
  quantity?: number;
};