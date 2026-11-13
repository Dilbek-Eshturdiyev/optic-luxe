import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductDetail from '../components/shop/ProductDetail';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl font-bold text-brown-950 mb-4 italic">
          Kechirasiz, bunday ko'zoynak topilmadi
        </h2>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brown-950 text-cream-50 text-sm font-medium hover:bg-brown-900 transition italic"
        >
          <ArrowLeft size={16} /> Katalogga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold text-brown-600 hover:text-brown-950 transition-colors mb-6 italic"
      >
        <ArrowLeft size={16} /> Kolleksiyaga qaytish
      </Link>
      <ProductDetail product={product} />
    </div>
  );
}
