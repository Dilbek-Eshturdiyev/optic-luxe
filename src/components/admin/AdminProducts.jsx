import React, { useState } from 'react';
import { products, formatPrice } from '../../data/products';
import { Plus, Edit3, Trash2, Tag, Layers, Check, X } from 'lucide-react';

export default function AdminProducts() {
  const [productList, setProductList] = useState(products);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'sun',
    price: '',
    material: '',
    stockCount: '',
    image: '',
    description: '',
  });

  const handleDelete = (id) => {
    if (confirm("Ushbu ko'zoynak modelini katalogdan o'chirishga ishonchingiz komilmi?")) {
      setProductList(productList.filter((p) => p.id !== id));
    }
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    const newProduct = {
      id: Date.now(),
      name: formData.name,
      brand: 'OPTIC LUXE',
      category: formData.category,
      price: Number(formData.price),
      oldPrice: null,
      discount: 0,
      image: formData.image || 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      description: formData.description || "Yangi nozik dizayndagi zamonaviy ko'zoynak.",
      material: formData.material || 'Premium Titanium',
      stockCount: Number(formData.stockCount) || 10,
      visionGrades: ['-1.00', '-2.00'],
      inStock: true,
      rating: 5.0,
      reviews: 1,
      isNew: true,
      isBestseller: false,
    };

    setProductList([newProduct, ...productList]);
    setShowAddModal(false);
    setFormData({
      name: '',
      category: 'sun',
      price: '',
      material: '',
      stockCount: '',
      image: '',
      description: '',
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-brown-950 italic">
            Ko'zoynaklar Katalogi va Tahrirlash
          </h3>
          <p className="text-xs text-brown-600 italic">
            Ombordagi barcha premium modellarni sozlash va yangilarini joylash
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brown-950 text-cream-50 hover:bg-brown-900 text-xs font-semibold tracking-wide italic transition-colors shadow-md"
        >
          <Plus className="w-4 h-4 text-gold-400" /> Yangi Ko'zoynak Qo'shish
        </button>
      </div>

      {/* Grid of Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productList.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-brown-200/70 overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-all"
          >
            <div className="relative aspect-square overflow-hidden bg-cream-100">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-brown-950/80 text-cream-50 rounded-lg text-[10px] font-bold uppercase tracking-wider italic backdrop-blur-sm">
                {item.category}
              </span>
              <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 text-brown-950 rounded-md text-[10px] font-bold italic shadow">
                {item.stockCount} dona
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brown-500 font-bold italic">
                  {item.brand}
                </p>
                <h4 className="font-display font-bold text-brown-950 text-base mt-0.5 italic">
                  {item.name}
                </h4>
                <p className="text-xs text-brown-600 line-clamp-2 mt-1 italic">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-brown-100 flex items-center justify-between">
                <span className="font-display font-bold text-brown-950 text-sm italic">
                  {formatPrice(item.price)}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => alert(`${item.name} tahrirlash oynasi ochilmoqda`)}
                    className="p-1.5 rounded-lg text-brown-600 hover:text-brown-950 hover:bg-cream-100 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:text-rose-900 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-950/70 backdrop-blur-sm">
          <div className="bg-cream-50 rounded-2xl max-w-lg w-full p-6 border border-brown-200 shadow-2xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1 text-brown-600 hover:text-brown-950"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display text-xl font-bold text-brown-950 mb-1 italic">
              Katalogga Yangi Model Kiritish
            </h3>
            <p className="text-xs text-brown-600 mb-6 italic">
              Ko'zoynak xususiyatlari va boshlang'ich ma'lumotlarini to'ldiring
            </p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                  Model Nomi
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Venice Royal"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                    Kategoriya
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                  >
                    <option value="sun">Quyosh</option>
                    <option value="optical">Optik</option>
                    <option value="sport">Sport</option>
                    <option value="fashion">Fashion</option>
                    <option value="kids">Bolalar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                    Narxi (so'm)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="850000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                    Material
                  </label>
                  <input
                    type="text"
                    placeholder="Titanium / Asetat"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                    Zaxiradagi Soni
                  </label>
                  <input
                    type="number"
                    placeholder="20"
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown-800 uppercase italic mb-1">
                  Rasm Havolasi (URL)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brown-200 bg-white text-xs italic focus:outline-none focus:ring-2 focus:ring-brown-800"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-brown-700 hover:bg-cream-200 italic"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brown-950 text-cream-50 text-xs font-semibold hover:bg-brown-900 italic shadow"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
