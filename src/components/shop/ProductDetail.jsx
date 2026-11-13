import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingBag, CreditCard, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../data/products';
import { useCart } from '../../context/CartContext';
import InstallmentCalculator from './InstallmentCalculator';

export default function ProductDetail({ product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [selectedVision, setSelectedVision] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showInstallment, setShowInstallment] = useState(false);

  const { addItem } = useCart();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedVision, selectedColor);
    }
  };

  const images = product.images || [product.image];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Back link */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-sm text-brown-500 hover:text-brown-950 transition-colors mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          Do'konga qaytish
        </Link>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Image gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-cream-100">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === i
                        ? 'border-brown-950'
                        : 'border-transparent hover:border-brown-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-xs text-brown-500 uppercase tracking-wider">
              {product.brand}
            </p>
            <h1 className="font-display text-3xl md:text-4xl text-brown-950 mt-2">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.rating)
                        ? 'fill-gold-400 text-gold-400'
                        : 'text-brown-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-brown-500">
                {product.rating} ({product.reviews} sharh)
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-end gap-3">
              <span className="text-3xl font-display text-brown-950">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-lg text-brown-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {product.discount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-5 text-brown-700 leading-relaxed">
              {product.description}
            </p>

            {/* Info badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-cream-100 text-brown-700 text-xs rounded-full">
                {product.material}
              </span>
              <span className="px-3 py-1 bg-cream-100 text-brown-700 text-xs rounded-full">
                {product.lensType}
              </span>
            </div>

            {/* Color selector */}
            <div className="mt-6">
              <p className="text-sm font-medium text-brown-700 mb-2">
                Rang: <span className="text-brown-950">{selectedColor}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                      selectedColor === color
                        ? 'border-brown-950 bg-brown-950 text-cream-50'
                        : 'border-brown-200 text-brown-700 hover:border-brown-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Vision grade selector */}
            {product.visionGrades.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-medium text-brown-700 mb-2">
                  Ko'rish darajasi
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {product.visionGrades.map((vg) => (
                    <button
                      key={vg}
                      onClick={() =>
                        setSelectedVision(selectedVision === vg ? '' : vg)
                      }
                      className={`py-2 rounded-lg border text-sm text-center transition-colors ${
                        selectedVision === vg
                          ? 'border-brown-950 bg-brown-950 text-cream-50'
                          : 'border-brown-200 text-brown-700 hover:border-brown-400'
                      }`}
                    >
                      {vg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-sm font-medium text-brown-700 mb-2">Miqdor</p>
              <div className="inline-flex items-center border border-brown-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-cream-100 transition-colors text-brown-700"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-2 text-brown-950 font-medium text-sm min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-cream-100 transition-colors text-brown-700"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stock */}
            <div className="mt-4 flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.inStock ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              <span className="text-sm text-brown-600">
                {product.inStock
                  ? `Omborda: ${product.stockCount} dona`
                  : "Hozirda mavjud emas"}
              </span>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center gap-2 bg-brown-950 text-cream-50 px-6 py-4 rounded-full font-medium hover:bg-brown-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5" />
                Savatga qo'shish
              </button>
              <button
                onClick={() => setShowInstallment(true)}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-brown-950 text-brown-950 px-6 py-4 rounded-full font-medium hover:bg-brown-950 hover:text-cream-50 transition-colors"
              >
                <CreditCard className="w-5 h-5" />
                Nasiyaga olish
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Installment calculator modal */}
      <InstallmentCalculator
        price={product.price}
        isOpen={showInstallment}
        onClose={() => setShowInstallment(false)}
      />
    </>
  );
}
