import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
// import { mockProducts, filterProducts } from '../data/mockData';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Product } from '../../types/product';
import { getProducts } from '../../lib/queries/products';

export const CollectionsPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    gender: [] as string[],
    category: [] as string[],
    priceRange: [0, 15000] as [number, number],
    sortBy: 'default' as string,
  });
//   const [sortOpen, setSortOpen] = useState(false);

// const sortOptions = [
//   { label: 'Price: Low to High', value: 'price-low' },
//   { label: 'Price: High to Low', value: 'price-high' },
//   { label: 'Highest Rated', value: 'rating' },
// ];

// useEffect(() => {
//   const fetchProducts = async () => {
//     const gender = searchParams.get('gender');
//     const filter = searchParams.get('filter');

//     const result = await getProducts(
//       filter || undefined,
//       gender || undefined
//     );

//     setProducts(result.data || []);
//     setFilteredProducts(result.data || []);
//   };

//   fetchProducts();
// }, [searchParams]);

//   useEffect(() => {
//   const fetchProducts = async () => {
//     const result = await getProducts();

//     setProducts(result.data || []);
//   };

//   fetchProducts();
// }, []);

useEffect(() => {
  const fetchProducts = async () => {
    const genderParam = searchParams.get('gender');
    const filterParam = searchParams.get('filter');

    const activeGenderFilters =
      filters.gender.length > 0
        ? filters.gender
        : genderParam
          ? [genderParam]
          : undefined;

    const result = await getProducts({
      gender: activeGenderFilters,
      category: filters.category.length ? filters.category : undefined,
      priceRange: filters.priceRange,
      sortBy: (filterParam as any) || filters.sortBy,
    });

    setFilteredProducts(result.data || []);
  };

  fetchProducts();
}, [searchParams, filters]);

 const handleGenderToggle = (gender: string) => {
  setFilters(prev => {
    const exists = prev.gender.includes(gender);

    return {
      ...prev,
      gender: exists
        ? prev.gender.filter(g => g !== gender)
        : [...prev.gender, gender],
    };
  });
};

 const handleCategoryToggle = (category: string) => {
  setFilters(prev => {
    const exists = prev.category.includes(category);

    return {
      ...prev,
      category: exists
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category],
    };
  });
};

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-[#7C3AED] via-[#EC4899] to-[#F97316] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Collections</h1>
          <p className="text-xl text-white/90">Discover your unique style</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 rounded-xl font-medium"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          <aside className={`lg:block ${showFilters ? 'block' : 'hidden'} w-full lg:w-64 flex-shrink-0`}>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
              <h3 className="font-semibold text-lg mb-4">Filters</h3>

              <div className="mb-6">
                <h4 className="font-medium mb-3">Gender</h4>
                {['men', 'women', 'kids'].map(gender => (
                  <label key={gender} className="flex items-center gap-2 mb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.gender.includes(gender)}
                      onChange={() => handleGenderToggle(gender)}
                      className="w-4 h-4 accent-[#7C3AED]"
                    />
                    <span className="capitalize">{gender}</span>
                  </label>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-3">Category</h4>
                {['casual', 'formal', 'party wear', 'traditional', 'seasonal'].map(category => (
                  <label key={category} className="flex items-center gap-2 mb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.category.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-4 h-4 accent-[#7C3AED]"
                    />
                    <span className="capitalize">{category.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-3">Price Range</h4>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={e => setFilters(prev => ({ ...prev, priceRange: [Number(e.target.value), prev.priceRange[1]] }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                    placeholder="Min"
                  />
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={e => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], Number(e.target.value)] }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                    placeholder="Max"
                  />
                </div>
              </div>

              <button
                onClick={() => setFilters({ gender: [], category: [], priceRange: [0, 15000], sortBy: 'default' })}
                className="w-full px-4 py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Clear All
              </button>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                <span className="font-semibold">{filteredProducts.length}</span> products found
              </p>
              {/* <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                  className="appearance-none px-6 py-2 pr-10 bg-white border border-gray-200 rounded-lg font-medium cursor-pointer focus:outline-none focus:border-[#7C3AED]"
                >
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div> */}
              {/* <div className="relative">
  <button
    onClick={() => setSortOpen(prev => !prev)}
    className="flex items-center justify-between gap-3 px-6 py-2 bg-white border border-gray-200 rounded-lg font-medium text-sm text-gray-700 hover:border-gray-300"
  >
    <span>
      {sortOptions.find(o => o.value === filters.sortBy)?.label}
    </span>

    <ChevronDown
      className={`w-5 h-5 text-gray-400 transition-transform ${
        sortOpen ? 'rotate-180' : ''
      }`}
    />
  </button>

  {sortOpen && (
    <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
      {sortOptions.map(option => (
        <button
          key={option.value}
          onClick={() => {
            setFilters(prev => ({
              ...prev,
              sortBy: option.value,
            }));
            setSortOpen(false);
          }}
          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
            filters.sortBy === option.value
              ? 'bg-gray-50 font-semibold text-[#7C3AED]'
              : 'text-gray-700'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )}
</div> */}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-2xl font-semibold text-gray-400 mb-2">No products found</p>
                <p className="text-gray-500">Try adjusting your filters</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
