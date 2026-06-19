import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Truck, RotateCcw, Shield, ChevronRight, Minus, Plus } from 'lucide-react';
// import { getProductById } from '../data/mockData';
import { getProductById } from '../../lib/queries/products';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data/mockData';
import { Product } from '../../types/product';
import { toast } from "sonner";
import { addToCart } from '../../lib/queries/cart';


export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshCartCount } = useApp();
  const { addToWishlist, removeFromWishlist, isInWishlist, addToRecentlyViewed } = useApp();

  // const product = getProductById(id || '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

//   const { id } = useParams();
// const navigate = useNavigate();

const [product, setProduct] = useState<Product | null>(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchProduct = async () => {
    if (!id) return;

    setLoading(true);

    const result = await getProductById(id);

    setProduct(result.data || null);

    setLoading(false);
  };

  fetchProduct();
}, [id]);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0].name);
    }
    window.scrollTo(0, 0);
  }, [id, product]);

  useEffect(() => {
  setSelectedImage(0);
}, [selectedColor]);

  // if (!product) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-center">
  //         <p className="text-2xl font-semibold mb-4">Product not found</p>
  //         <button
  //           onClick={() => navigate('/collections')}
  //           className="px-6 py-3 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition-colors"
  //         >
  //           Browse Collections
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }

  if (loading) {
  return <div>Loading...</div>;
}

if (!product) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-2xl font-semibold mb-4">Product not found</p>
        <button
          onClick={() => navigate('/collections')}
          className="px-6 py-3 bg-[#7C3AED] text-white rounded-full"
        >
          Browse Collections
        </button>
      </div>
    </div>
  );
}
  const inWishlist = isInWishlist(product.id);
  const selectedColorData = product.colors.find(
  color => color.name === selectedColor
);


const currentImages =
  selectedColorData?.images?.length
    ? selectedColorData.images
    : product.images;
  // const relatedProducts = mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

const handleAddToCart = async () => {
  if (!user) {
    navigate("/login");
    return;
  }

  if (product.stock === 0) return;

  try {
    await addToCart({
      userId: user.id,
      productId: product.id,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    toast.success("Added to cart 🛒");
    await refreshCartCount(user.id);
  } catch (error: any) {
    console.error(error);
    toast.error(error.message || "Failed to add to cart");
  }
};

  const handleWishlist = () => {
  if (!user) {
    navigate('/login');
    return;
  }

  if (inWishlist) {
    removeFromWishlist(product.id);
  } else {
    addToWishlist(product);
  }
};

const handleBuyNow = async () => {
  if (!user) {
    navigate("/login");
    return;
  }

  if (product.stock === 0) return;

  try {
    await addToCart({
      userId: user.id,
      productId: product.id,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    toast.success("Added to cart 🛒");

    navigate("/cart");
  } catch (error: any) {
    console.error(error);
    toast.error(error.message || "Failed to process buy now");
  }
};

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <button onClick={() => navigate('/')} className="hover:text-[#7C3AED]">Home</button>
          <ChevronRight className="w-4 h-4" />
          <button onClick={() => navigate('/collections')} className="hover:text-[#7C3AED]">Collections</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">{product.title}</span>
        </div> */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden mb-4">
              <img
              src={currentImages[selectedImage]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {currentImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {currentImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? 'border-[#7C3AED]' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{product.title}</h1>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-[#F97316] text-[#F97316]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-gray-500">({product.reviews} reviews)</span>
                </div>
              </div>
              <button
                onClick={handleWishlist}
                className={`p-3 rounded-full transition-all ${
                  inWishlist
                    ? 'bg-[#EC4899] text-white scale-110'
                    : 'bg-gray-100 text-gray-600 hover:bg-[#EC4899] hover:text-white'
                }`}
              >
                <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl font-bold text-[#7C3AED]">₹{product.price}</span>
              {product.price && (
                <>
                  <span className="text-2xl text-gray-400 line-through">₹{product.originalPrice}</span>
                  <span className="px-3 py-1 bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white rounded-full text-sm font-semibold">
                    {product.discount_price}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Size</h3>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-[#7C3AED] text-white scale-110'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Color</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`group relative transition-all ${
                      selectedColor === color.name ? 'scale-110' : ''
                    }`}
                    title={color.name}
                  >
                    <div
                      className={`w-12 h-12 rounded-full border-4 transition-all ${
                        selectedColor === color.name ? 'border-[#7C3AED]' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-600 ml-2">
                  {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                </span>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 px-6 py-4 bg-white border-2 border-[#7C3AED] text-[#7C3AED] rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#7C3AED] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              {/* <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 px-6 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button> */}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Truck, text: 'Free shipping above ₹999' },
                { icon: RotateCcw, text: '7 days easy returns' },
                { icon: Shield, text: '100% authentic' },
              ].map(({ icon: Icon, text }, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                  <Icon className="w-6 h-6 text-[#7C3AED] mb-2" />
                  <p className="text-xs text-gray-600">{text}</p>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-semibold mb-4">Product Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium capitalize">{product.category.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender</span>
                  <span className="font-medium capitalize">{product.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available Sizes</span>
                  <span className="font-medium">{product.sizes.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available Colors</span>
                  <span className="font-medium">{product.colors.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
{/* 
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )} */}
      </div>
    </div>
  );
};
