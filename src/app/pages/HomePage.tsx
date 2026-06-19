import { useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Star, TrendingUp, Sparkles, ChevronRight, Truck, Shield, HeadphonesIcon } from 'lucide-react';
// import { getFeaturedProducts, getTrendingProducts, getNewArrivals, mockProducts } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { getTrendingProducts, getFeaturedProducts, getNewArrivals } from '../../lib/queries/products';
import { Product } from '../../types/product';
import { getCategoryBanners } from '../../lib/queries/banners';
import { Banner } from '../../types/banner';
import { getHomepageReviews } from '../../lib/queries/reviews';
import { Review } from '../../types/review';
import { subscribeToNewsletter } from '../../lib/queries/newsletter';


export const HomePage = () => {
  const navigate = useNavigate();
  const { recentlyViewed } = useApp();
  // const featuredProducts = getFeaturedProducts();
  // const trendingProducts = getTrendingProducts();
  // const newArrivals = getNewArrivals();
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categoryBanners, setCategoryBanners] = useState<Banner[]>([]);
  const [homepageReviews, setHomepageReviews] = useState<Review[]>([]);
  const [products, setProducts] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');
const [newsletterError, setNewsletterError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

 useEffect(() => {
const fetchData = async () => {
  const [
    trending,
    featured,
    newest,
    banners,
    reviews,
  ] = await Promise.all([
    getTrendingProducts(),
    getFeaturedProducts(),
    getNewArrivals(),
    getCategoryBanners(),
    getHomepageReviews(),
  ]);

  setTrendingProducts(trending.data || []);
  setFeaturedProducts(featured.data || []);
  setNewArrivals(newest.data || []);
  setCategoryBanners(banners.data || []);
  setHomepageReviews(reviews.data || []);
};

    fetchData();
    
  }, []);

const handleSubscribe = async () => {
  setNewsletterMessage('');
  setNewsletterError('');

  const result = await subscribeToNewsletter(newsletterEmail);

  if (result.error) {
    setNewsletterError(result.error.message);

    setTimeout(() => {
      setNewsletterError('');
    }, 3000);

    return;
  }

  setNewsletterMessage('Thank you for subscribing!');
  setNewsletterEmail('');

  setTimeout(() => {
    setNewsletterMessage('');
  }, 3000);
};

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[600px] bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Wear Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80">
                Creativity
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Express yourself with unique, colorful fashion that stands out from the crowd
            </p>
            <button
              onClick={() => navigate('/collections')}
              className="px-8 py-4 bg-white text-[#7C3AED] rounded-full font-semibold text-lg hover:scale-105 transition-transform flex items-center gap-2"
            >
              Explore Collections
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            {
              title: 'Men',
              image: 'https://images.unsplash.com/photo-1571867424485-369464ed33cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
              gradient: 'from-[#7C3AED] to-[#6D28D9]',
            },
            {
              title: 'Women',
              image: 'https://images.unsplash.com/photo-1764698192457-c7cb840ecfa2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
              gradient: 'from-[#EC4899] to-[#DB2777]',
            },
            {
              title: 'Kids',
              image: 'https://images.unsplash.com/photo-1553367998-6ea7e682d40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
              gradient: 'from-[#F97316] to-[#EA580C]',
            },
          ].map(({ title, image, gradient }) => (
            <div
              key={title}
              onClick={() => navigate(`/collections?gender=${title.toLowerCase()}`)}
              className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-60 group-hover:opacity-70 transition-opacity`} />
              <div className="absolute inset-0 flex items-end p-8">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">{title}</h2>
                  <button className="text-white flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
                    Shop Now
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
  {categoryBanners.map((banner) => (
    <div
      key={banner.id}
      onClick={() => navigate(banner.target_url)}
      className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
    >
      <img
        src={banner.image_url}
        alt={banner.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* <div className="absolute inset-0 bg-black/30" /> */}

      <div
  className="absolute inset-0 opacity-60 group-hover:opacity-70 transition-opacity"
  style={{
    background: `linear-gradient(to top, ${banner.gradient_from}, ${banner.gradient_to})`,
  }}
/>

      <div className="absolute inset-0 flex items-end p-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">
            {banner.title}
          </h2>

          <button className="text-white flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
            Shop Now
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-[#7C3AED]" />
              <h2 className="text-3xl font-bold">Trending Now</h2>
            </div>
            <button
              onClick={() => navigate('/collections?filter=trending')}
              className="text-[#7C3AED] font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* {trendingProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))} */}
{trendingProducts.slice(0, 4).map(product => (
  <ProductCard key={product.id} product={product} />
))}
          </div>
        </section>

        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#EC4899]" />
              <h2 className="text-3xl font-bold">New Arrivals</h2>
            </div>
            <button
              onClick={() => navigate('/collections?filter=new')}
              className="text-[#EC4899] font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-[#F97316]" />
              <h2 className="text-3xl font-bold">Featured Collection</h2>
            </div>
            <button
              onClick={() => navigate('/collections?filter=featured')}
              className="text-[#F97316] font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {recentlyViewed.length > 0 && (
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-20">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-4 text-center">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {/* {[
                {
                  name: 'Priya Sharma',
                  rating: 5,
                  text: 'Love the vibrant colors and quality! These clothes truly let me express my creativity.',
                },
                {
                  name: 'Rahul Verma',
                  rating: 5,
                  text: 'Amazing collection! The fit is perfect and the designs are so unique. Highly recommend!',
                },
                {
                  name: 'Anjali Mehta',
                  rating: 5,
                  text: 'Finally found a brand that matches my style. The products are premium quality and super comfortable.',
                },
              ].map((review, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl">
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#F97316] text-[#F97316]" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">{review.text}</p>
                  <p className="font-semibold">{review.name}</p>
                </div>
              ))} */}
                {homepageReviews.map((review, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl">
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#F97316] text-[#F97316]" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">{review.comment}</p>
                  <p className="font-semibold">{review.user_name}</p>
                </div>
              ))}
              
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-3xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Newsletter</h2>
            <p className="text-xl mb-6 text-white/90">Get exclusive deals and updates delivered to your inbox</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button onClick={handleSubscribe} className="px-8 py-3 bg-white text-[#7C3AED] rounded-full font-semibold hover:scale-105 transition-transform " >
                Subscribe
              </button>
            
            </div>
            {newsletterMessage && (
  <p className="mt-4 text-white font-medium text-center">
    {newsletterMessage}
  </p>
)}

{newsletterError && (
  <p className="mt-4 text-red-200 font-medium text-center">
    {newsletterError}
  </p>
)}
          </div>
        </section>

        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Truck, title: 'Free Shipping', text: 'On orders above ₹999' },
              { icon: Shield, title: 'Secure Payment', text: '100% secure transactions' },
              { icon: HeadphonesIcon, title: '24/7 Support', text: 'Dedicated customer service' },
            ].map(({ icon: Icon, title, text }, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
