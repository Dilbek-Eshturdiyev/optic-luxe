import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatPrice } from '../../data/products';

export default function ProductCard({ product }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        to={`/product/${product.id}`}
        className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300"
      >
        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                -{product.discount}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-gold-400 text-brown-950 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                Yangi
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-brown-950 text-cream-50 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-xs text-brown-500 uppercase tracking-wider">
            {product.brand}
          </p>
          <h3 className="font-display text-lg text-brown-950 mt-1">
            {product.name}
          </h3>

          {/* Price */}
          <div className="mt-2 flex items-center gap-2">
            <span className="font-semibold text-brown-950">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-brown-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(product.rating)
                      ? 'fill-gold-400 text-gold-400'
                      : 'text-brown-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-brown-500 ml-1">
              ({product.reviews})
            </span>
          </div>

          {/* Button */}
          <div className="mt-3">
            <span className="inline-block text-sm text-brown-700 hover:text-brown-950 hover:bg-cream-200 px-3 py-1.5 rounded-full transition-colors duration-200">
              Ko'rish →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
