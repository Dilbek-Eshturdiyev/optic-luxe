import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products, formatPrice } from '../../data/products';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function FeaturedCollection() {
  const featured = products.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="font-display text-3xl md:text-4xl text-brown-950">
          Tanlangan Kolleksiya
        </h2>
        <p className="mt-3 text-brown-500 text-lg">
          Eng mashhur va sevimli modellarimiz
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {featured.map((product) => (
          <motion.div key={product.id} variants={item}>
            <Link
              to={`/product/${product.id}`}
              className="group relative block overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brown-950/0 group-hover:bg-brown-950/30 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cream-50 text-brown-950 px-6 py-2 rounded-full text-sm font-medium">
                    Batafsil
                  </span>
                </div>

                {/* Discount badge */}
                {product.discount > 0 && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    -{product.discount}%
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-display text-lg text-brown-950">
                  {product.name}
                </h3>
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
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
