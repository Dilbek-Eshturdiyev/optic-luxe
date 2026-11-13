import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../data/products';

export default function CartItem({ item, index }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="flex gap-4 py-4 border-b border-brown-100 last:border-0"
    >
      {/* Product Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-cream-100">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-brown-900 truncate">
          {item.product.name}
        </h4>

        <div className="flex flex-wrap gap-x-3 mt-0.5">
          {item.color && (
            <p className="text-xs text-brown-400 font-body">{item.color}</p>
          )}
          {item.visionGrade && (
            <p className="text-xs text-brown-400 font-body">
              {item.visionGrade}
            </p>
          )}
        </div>

        <p className="text-sm font-semibold text-brown-950 mt-1.5">
          {formatPrice(item.product.price)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(index, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-7 h-7 rounded-lg bg-cream-100 flex items-center justify-center text-brown-600 hover:bg-cream-200 transition disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-medium text-brown-800 w-6 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(index, item.quantity + 1)}
              className="w-7 h-7 rounded-lg bg-cream-100 flex items-center justify-center text-brown-600 hover:bg-cream-200 transition cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={() => removeItem(index)}
            className="p-1.5 rounded-lg text-brown-300 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
