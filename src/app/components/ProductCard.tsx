import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types/product';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { toast } from "sonner";
import { addToCart } from "../../lib/queries/cart";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { user, refreshCartCount, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const navigate = useNavigate();
  const inWishlist = isInWishlist(product.id);

const handleAddToCart = async (e: React.MouseEvent) => {
  e.stopPropagation();

  if (!user) {
    navigate('/login');
    return;
  }

  if (product.stock === 0) {
    toast.error("Product is out of stock");
    return;
  }

  try {
    await addToCart({
      userId: user.id,
      productId: product.id,
      size: product.sizes[0],
      color: product.colors[0].name,
      quantity: 1,
    });

    toast.success("Added to cart 🛒");
    await refreshCartCount(user.id);
  } catch (error: any) {
    console.error(error);
    toast.error(error.message || "Failed to add to cart");
  }
};

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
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

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#7C3AED] transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* {product.discount_price && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white px-3 py-1 rounded-full">
            {product.discount_price}% OFF
          </div>
        )} */}
        {product.discount_price && product.discount_price < product.price && (
  <div className="absolute top-3 left-3 bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white px-3 py-1 rounded-full">
    {Math.round(
      ((product.price - product.discount_price) / product.price) * 100
    )}% OFF
  </div>
)}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            inWishlist
              ? 'bg-[#EC4899] text-white scale-110'
              : 'bg-white/90 text-gray-600 hover:bg-[#EC4899] hover:text-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 w-10 h-10 bg-[#7C3AED] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-[#6D28D9]"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 mb-1">{product.title}</h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-[#F97316] text-[#F97316]" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          {/* <span className="text-xl font-bold text-[#7C3AED]">₹{product.price}</span> */}
          <span className="text-xl font-bold text-[#7C3AED]">
  ₹{product.discount_price || product.price}
</span>
          {product.price && (
            <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
          )}
        </div>
        {product.stock < 20 && product.stock > 0 && (
          <p className="text-xs text-[#F97316] mt-2">Only {product.stock} left!</p>
        )}
        {product.stock === 0 && (
          <p className="text-xs text-red-500 mt-2">Out of Stock</p>
        )}
      </div>
    </div>
  );
};
