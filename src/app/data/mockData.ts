import { Product } from '../context/AppContext';

export const mockProducts: Product[] = [
  {
    id: 'p1',
    title: 'Vibrant Doodle Bomber Jacket',
    description: 'A stunning purple and orange bomber jacket that embodies creativity and modern street style. Perfect for making a bold statement.',
    category: 'casual',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1571867424485-369464ed33cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1571867424485-369464ed33cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Purple Orange', hex: '#7C3AED' },
      { name: 'Navy Blue', hex: '#1E3A8A' },
    ],
    price: 2499,
    originalPrice: 3999,
    discount: 38,
    stock: 45,
    rating: 4.8,
    reviews: 234,
    featured: true,
    trending: true,
  },
  {
    id: 'p2',
    title: 'Colorful Pajama Set',
    description: 'Comfortable and stylish orange and white pajama set perfect for casual outings and weekend vibes.',
    category: 'casual',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1624353656309-8be1a6c457be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Orange', hex: '#F97316' },
      { name: 'Pink', hex: '#EC4899' },
    ],
    price: 1899,
    originalPrice: 2999,
    discount: 37,
    stock: 67,
    rating: 4.6,
    reviews: 189,
    trending: true,
  },
  {
    id: 'p3',
    title: 'Red Knit Winter Cap & Jacket',
    description: 'Stay warm in style with this cozy red knit cap and gray jacket combo, perfect for chilly days.',
    category: 'seasonal',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1612029938221-a01e8c947edb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Red Gray', hex: '#EF4444' },
      { name: 'Black', hex: '#000000' },
    ],
    price: 3199,
    originalPrice: 4999,
    discount: 36,
    stock: 23,
    rating: 4.7,
    reviews: 156,
    newArrival: true,
  },
  {
    id: 'p4',
    title: 'Premium Multicolor Fashion Collection',
    description: 'Explore our curated collection of vibrant, premium fashion pieces that celebrate creativity and individuality.',
    category: 'party-wear',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1732310141503-32bdab8eca11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Multi', hex: '#7C3AED' },
      { name: 'Rainbow', hex: '#EC4899' },
    ],
    price: 4599,
    originalPrice: 6999,
    discount: 34,
    stock: 12,
    rating: 4.9,
    reviews: 287,
    featured: true,
  },
  {
    id: 'p5',
    title: 'Urban Streetwear Combo',
    description: 'Bold and edgy streetwear combination perfect for the fashion-forward individual who loves to stand out.',
    category: 'casual',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1623517621912-b03b457ddbbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Purple', hex: '#7C3AED' },
      { name: 'Orange', hex: '#F97316' },
    ],
    price: 2899,
    stock: 34,
    rating: 4.5,
    reviews: 98,
    trending: true,
  },
  {
    id: 'p6',
    title: 'Earthy Tones Premium Coat',
    description: 'Elegant brown coat paired with green pants for a sophisticated, earthy aesthetic.',
    category: 'formal',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1590033951631-a3b5dc4d368f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Brown', hex: '#92400E' },
      { name: 'Beige', hex: '#D6BCAB' },
    ],
    price: 5299,
    originalPrice: 7999,
    discount: 34,
    stock: 18,
    rating: 4.8,
    reviews: 143,
    featured: true,
  },
  {
    id: 'p7',
    title: 'Rainbow Gradient Statement Coat',
    description: 'Make heads turn with this stunning rainbow gradient coat featuring blue, yellow, and pink hues.',
    category: 'party-wear',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1546561925-a427a021303a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Rainbow', hex: '#EC4899' },
      { name: 'Blue', hex: '#3B82F6' },
    ],
    price: 6799,
    originalPrice: 9999,
    discount: 32,
    stock: 8,
    rating: 4.9,
    reviews: 321,
    featured: true,
    trending: true,
  },
  {
    id: 'p8',
    title: 'Classic Brown Overcoat',
    description: 'Timeless brown overcoat with gray pants for a refined, professional look.',
    category: 'formal',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1590033951589-f66de432968d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Brown', hex: '#92400E' },
      { name: 'Charcoal', hex: '#374151' },
    ],
    price: 4899,
    originalPrice: 6999,
    discount: 30,
    stock: 29,
    rating: 4.7,
    reviews: 176,
    newArrival: true,
  },
  {
    id: 'p9',
    title: 'Paint Splatter Art Tee',
    description: 'Express your artistic side with this unique colorful paint splatter shirt - perfect for creative souls.',
    category: 'casual',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1763256649507-1fb1d9f43c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Multi', hex: '#7C3AED' },
      { name: 'White Base', hex: '#FFFFFF' },
    ],
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    stock: 56,
    rating: 4.6,
    reviews: 267,
    trending: true,
    newArrival: true,
  },
  {
    id: 'p10',
    title: 'Dollar Sign Graphic Tee',
    description: 'Bold statement t-shirt with dollar sign graphics - for those who aren\'t afraid to show ambition.',
    category: 'casual',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1763550379507-ea4da16ab274?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#000000' },
    ],
    price: 999,
    originalPrice: 1499,
    discount: 33,
    stock: 89,
    rating: 4.4,
    reviews: 432,
    trending: true,
  },
  {
    id: 'p11',
    title: 'Colorful Fur Coat Ensemble',
    description: 'Luxurious and bold fur coat with vibrant colors - perfect for making a statement at any event.',
    category: 'party-wear',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1764698192457-c7cb840ecfa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Multi', hex: '#EC4899' },
      { name: 'Purple', hex: '#7C3AED' },
    ],
    price: 8999,
    originalPrice: 12999,
    discount: 31,
    stock: 5,
    rating: 4.9,
    reviews: 89,
    featured: true,
  },
  {
    id: 'p12',
    title: 'Chic Street Style Outfit',
    description: 'Modern street fashion ensemble that combines comfort with cutting-edge style.',
    category: 'casual',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1764698192249-641a17d7a4fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Navy', hex: '#1E3A8A' },
      { name: 'Orange', hex: '#F97316' },
    ],
    price: 3299,
    stock: 41,
    rating: 4.7,
    reviews: 203,
    newArrival: true,
  },
  {
    id: 'p13',
    title: 'Retro Striped Ensemble',
    description: 'Vintage-inspired colorful striped outfit with sunglasses for a retro-chic vibe.',
    category: 'party-wear',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1764698192655-2beff44ad6cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Multi Stripe', hex: '#7C3AED' },
      { name: 'Rainbow', hex: '#EC4899' },
    ],
    price: 3799,
    originalPrice: 5499,
    discount: 31,
    stock: 27,
    rating: 4.8,
    reviews: 178,
    trending: true,
  },
  {
    id: 'p14',
    title: 'Money Trees Graphic Tee',
    description: 'Premium black t-shirt with "my money grows like trees" graphic - motivation meets style.',
    category: 'casual',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1763550347126-6764c39e2c7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    price: 1199,
    originalPrice: 1799,
    discount: 33,
    stock: 72,
    rating: 4.5,
    reviews: 298,
    newArrival: true,
  },
  {
    id: 'p15',
    title: 'Neon City Nights Outfit',
    description: 'Futuristic fashion for urban explorers - perfect for night outs in the city.',
    category: 'party-wear',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1762792668684-4408014ccfa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Neon', hex: '#F97316' },
      { name: 'Black', hex: '#000000' },
    ],
    price: 4299,
    originalPrice: 6499,
    discount: 34,
    stock: 19,
    rating: 4.8,
    reviews: 167,
    featured: true,
  },
  {
    id: 'p16',
    title: 'Blue & Red Summer Dress',
    description: 'Fresh and vibrant summer dress featuring blue top and red skirt - perfect for warm days.',
    category: 'casual',
    gender: 'women',
    images: [
      'https://images.unsplash.com/photo-1630874038341-ccf99d5a938e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blue Red', hex: '#3B82F6' },
      { name: 'Green Yellow', hex: '#10B981' },
    ],
    price: 2199,
    stock: 53,
    rating: 4.6,
    reviews: 221,
    trending: true,
  },
  {
    id: 'p17',
    title: 'Urban Mask Street Style',
    description: 'Contemporary streetwear with modern aesthetics - comfort meets style for the urban lifestyle.',
    category: 'casual',
    gender: 'men',
    images: [
      'https://images.unsplash.com/photo-1643762363556-73b340eeb14d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Tan', hex: '#D6BCAB' },
      { name: 'Black', hex: '#000000' },
    ],
    price: 2599,
    originalPrice: 3999,
    discount: 35,
    stock: 38,
    rating: 4.5,
    reviews: 142,
  },
  {
    id: 'p18',
    title: 'Kids Basketball Jersey Set',
    description: 'Cool and comfortable basketball-inspired outfit for active kids who love sports and style.',
    category: 'casual',
    gender: 'kids',
    images: [
      'https://images.unsplash.com/photo-1553367998-6ea7e682d40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Blue', hex: '#3B82F6' },
      { name: 'Pink', hex: '#EC4899' },
    ],
    price: 1499,
    originalPrice: 2299,
    discount: 35,
    stock: 64,
    rating: 4.7,
    reviews: 189,
    trending: true,
    newArrival: true,
  },
];

export const getProductsByGender = (gender: 'men' | 'women' | 'kids') => {
  return mockProducts.filter(p => p.gender === gender);
};

export const getProductsByCategory = (category: string) => {
  return mockProducts.filter(p => p.category === category);
};

export const getFeaturedProducts = () => {
  return mockProducts.filter(p => p.featured);
};

export const getTrendingProducts = () => {
  return mockProducts.filter(p => p.trending);
};

export const getNewArrivals = () => {
  return mockProducts.filter(p => p.newArrival);
};

export const getProductById = (id: string) => {
  return mockProducts.find(p => p.id === id);
};

export const searchProducts = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(
    p =>
      p.title.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
};

export const filterProducts = (
  products: Product[],
  filters: {
    gender?: string[];
    category?: string[];
    priceRange?: [number, number];
    sizes?: string[];
    colors?: string[];
  }
) => {
  let filtered = [...products];

  if (filters.gender && filters.gender.length > 0) {
    filtered = filtered.filter(p => filters.gender!.includes(p.gender));
  }

  if (filters.category && filters.category.length > 0) {
    filtered = filtered.filter(p => filters.category!.includes(p.category));
  }

  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  if (filters.sizes && filters.sizes.length > 0) {
    filtered = filtered.filter(p =>
      p.sizes.some(size => filters.sizes!.includes(size))
    );
  }

  if (filters.colors && filters.colors.length > 0) {
    filtered = filtered.filter(p =>
      p.colors.some(color => filters.colors!.includes(color.name))
    );
  }

  return filtered;
};
