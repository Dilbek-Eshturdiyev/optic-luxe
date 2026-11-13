import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products, CATEGORIES, VISION_GRADES } from '../../data/products';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedVision, setSelectedVision] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    // Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }

    // Vision grade
    if (selectedVision) {
      result = result.filter((p) =>
        p.visionGrades.includes(selectedVision)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, selectedVision]);

  return (
    <div>
      {/* Search bar */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brown-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Qidirish..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-brown-200 bg-cream-50 focus:border-brown-500 focus:ring-2 focus:ring-brown-200 outline-none transition text-brown-900"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-3 rounded-xl border border-brown-200 text-brown-700 hover:bg-cream-100 transition md:hidden"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Filters */}
      <div className={`${showFilters ? 'block' : 'hidden'} md:block space-y-4 mb-8`}>
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-brown-950 text-cream-50'
                  : 'bg-cream-100 text-brown-700 hover:bg-cream-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort & Vision */}
        <div className="flex flex-wrap gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-xl border border-brown-200 bg-cream-50 text-brown-700 text-sm outline-none focus:border-brown-500"
          >
            <option value="default">Saralash</option>
            <option value="price-asc">Narx: arzondan</option>
            <option value="price-desc">Narx: qimmattan</option>
            <option value="rating">Reyting</option>
            <option value="newest">Yangi</option>
          </select>

          <select
            value={selectedVision}
            onChange={(e) => setSelectedVision(e.target.value)}
            className="px-4 py-2 rounded-xl border border-brown-200 bg-cream-50 text-brown-700 text-sm outline-none focus:border-brown-500"
          >
            <option value="">Ko'rish darajasi</option>
            {VISION_GRADES.map((vg) => (
              <option key={vg.value} value={vg.value}>
                {vg.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product count */}
      <p className="text-sm text-brown-500 mb-4">
        {filtered.length} ta mahsulot topildi
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-brown-500 text-lg">Hech narsa topilmadi</p>
          <p className="text-brown-400 text-sm mt-2">
            Qidiruv so'zini o'zgartirib ko'ring
          </p>
        </motion.div>
      )}
    </div>
  );
}
