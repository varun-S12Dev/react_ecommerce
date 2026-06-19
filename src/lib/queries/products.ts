import { supabase } from '../supabaseClient';
import { Product, DbProduct } from '../../types/product';
import { Review, ProductRating } from '../../types/review';

const fetchReviews = async (): Promise<ProductRating[]> => {
  const { data, error } = await supabase
    .from('reviews')
    .select('product_id, rating');

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }

  return data || [];
};

const enrichProducts = (
  products: DbProduct[],
  reviews: ProductRating[]
): Product[] => {
  return products.map((product) => {
    const productReviews = reviews.filter(
      review => review.product_id === product.id
    );

    const reviewCount = productReviews.length;

    const averageRating =
      reviewCount === 0
        ? 0
        : productReviews.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / reviewCount;

    return {
      ...product,
      rating: Number(averageRating.toFixed(1)),
      reviews: reviewCount,
    };
  });
};

export const getTrendingProducts = async () => {
  const [{ data: products, error }, reviews] = await Promise.all([
    supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        category,
        gender,
        images,
        sizes,
        colors,
        price,
        discount_price,
        stock,
        is_trending,
        is_featured,
        created_at
      `)
      .eq('is_trending', true)
      .order('created_at', { ascending: false })
      .limit(4),
    fetchReviews(),
  ]);

  return {
    data: enrichProducts((products || []) as DbProduct[], reviews),
    error,
  };
};

export const getFeaturedProducts = async () => {
  const [{ data: products, error }, reviews] = await Promise.all([
    supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        category,
        gender,
        images,
        sizes,
        colors,
        price,
        discount_price,
        stock,
        is_trending,
        is_featured,
        created_at
      `)
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(4),
    fetchReviews(),
  ]);

  return {
    data: enrichProducts((products || []) as DbProduct[], reviews),
    error,
  };
};

export const getNewArrivals = async () => {
  const [{ data: products, error }, reviews] = await Promise.all([
    supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        category,
        gender,
        images,
        sizes,
        colors,
        price,
        discount_price,
        stock,
        is_trending,
        is_featured,
        created_at
      `)
      .order('created_at', { ascending: false })
      .limit(4),
    fetchReviews(),
  ]);

  return {
    data: enrichProducts((products || []) as DbProduct[], reviews),
    error,
  };
};

export const getProducts = async ({
  gender,
  category,
  priceRange,
  sortBy,
  page = 1,
  limit = 25,
}: {
  gender?: string[];
  category?: string[];
  priceRange?: [number, number];
  sortBy?: 'price-low' | 'price-high' | 'new' | 'default';
  page?: number;
  limit?: number;
}) => {
  const offset = (page - 1) * limit;

  let query = supabase
    .from('products')
    .select(`
      id,
      title,
      description,
      category,
      gender,
      images,
      sizes,
      colors,
      price,
      discount_price,
      stock,
      is_trending,
      is_featured,
      created_at
    `);

  // DB FILTERS ONLY
  if (gender?.length) {
    query = query.in('gender', gender);
  }

  if (category?.length) {
    query = query.in('category', category);
  }

  if (priceRange) {
    query = query
      .gte('price', priceRange[0])
      .lte('price', priceRange[1]);
  }

  // SORTING (DB LEVEL)
  if (sortBy === 'price-low') {
    query = query.order('price', { ascending: true });
  } else if (sortBy === 'price-high') {
    query = query.order('price', { ascending: false });
  } else {
    query = query.order('created_at', { ascending: false });
  }

  // PAGINATION (IMPORTANT)
  query = query.range(offset, offset + limit - 1);

  const [{ data: products, error }, reviews] = await Promise.all([
    query,
    fetchReviews(),
  ]);

  const enriched = enrichProducts(
    (products || []) as DbProduct[],
    reviews
  );

  // ONLY JS FILTER: rating
  return {
    data: enriched,
    error,
  };
};

export const getProductById = async (id: string) => {
  const [{ data: product, error }, reviews] = await Promise.all([
    supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        category,
        gender,
        images,
        sizes,
        colors,
        price,
        discount_price,
        stock,
        is_trending,
        is_featured,
        created_at
      `)
      .eq('id', id)
      .single(),

    fetchReviews(),
  ]);

  if (error) {
    return { data: null, error };
  }

  const enriched = enrichProducts(
    product ? [product] : [],
    reviews
  );

  return {
    data: enriched[0] || null,
    error: null,
  };
};