import { Heart, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export const WishlistPage = () => {
  const { wishlist, removeFromWishlist, addToCart } = useApp();
  const navigate = useNavigate();

  const handleMoveToCart = (product: any) => {
    addToCart({
      product,
      size: product.sizes[0],
      color: product.colors[0].name,
      quantity: 1,
    });
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">Add items you love to your wishlist!</p>
          <button
            onClick={() => navigate('/collections')}
            className="px-8 py-4 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition-colors"
          >
            Browse Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">My Wishlist</h1>
          <p className="text-xl text-white/90">{wishlist.length} items you love</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map(product => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div
                onClick={() => navigate(`/product/${product.id}`)}
                className="relative aspect-[3/4] overflow-hidden bg-gray-50 cursor-pointer group"
              >
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.discount && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.discount}% OFF
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="font-semibold text-lg line-clamp-1 mb-2 cursor-pointer hover:text-[#7C3AED]"
                >
                  {product.title}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl font-bold text-[#7C3AED]">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleMoveToCart(product)}
                    disabled={product.stock === 0}
                    className="flex-1 px-4 py-2 bg-[#7C3AED] text-white rounded-xl font-medium hover:bg-[#6D28D9] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {product.stock === 0 ? 'Out of Stock' : 'Move to Cart'}
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="px-4 py-2 border-2 border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
