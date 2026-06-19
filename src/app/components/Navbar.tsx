import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export const Navbar = () => {
  const {  cartCount, wishlist, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Discover', path: '/' },
    { label: 'Collections', path: '/collections' },
    // { label: 'Cart', path: '/cart' },
    // { label: 'Profile', path: user ? '/profile' : '/login' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            <div onClick={() => navigate('/')} className="cursor-pointer">
              <Logo size="sm" />
            </div>
            <div className="hidden md:flex gap-6">
              {navItems.map(item => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`text-sm font-medium transition-colors relative group ${
                    location.pathname === item.path
                      ? 'text-[#7C3AED]'
                      : 'text-gray-700 hover:text-[#7C3AED]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-[21px] left-0 w-full h-0.5 bg-[#7C3AED] transition-all ${
                      location.pathname === item.path ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-[#7C3AED] transition-colors"
              />
            </form>
            <button
              onClick={() => navigate('/wishlist')}
              className="relative p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <Heart className="w-6 h-6 text-gray-700" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#EC4899] text-white text-xs rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount  > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#7C3AED] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount }
                </span>
              )}
            </button>
            <button
              onClick={() => navigate(user ? '/profile' : '/login')}
              className="p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <User className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-50 rounded-full"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-[#7C3AED]"
              />
            </form>
            {navItems.map(item => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  navigate('/wishlist');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 rounded-xl font-medium hover:bg-gray-100 transition-colors"
              >
                <Heart className="w-5 h-5" />
                Wishlist ({wishlist.length})
              </button>
              <button
                onClick={() => {
                  navigate('/cart');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 rounded-xl font-medium hover:bg-gray-100 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                Cart ({cartCount })
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
