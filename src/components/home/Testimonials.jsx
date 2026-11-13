import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../../data/products';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Testimonials() {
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
          Mijozlarimiz Fikri
        </h2>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            variants={item}
            className="bg-white rounded-2xl p-6 shadow-sm"
          >
            {/* Avatar & info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-brown-200 text-brown-800 flex items-center justify-center font-display font-semibold text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="font-medium text-brown-950 text-sm">{t.name}</p>
                <p className="text-xs text-brown-500">{t.role}</p>
              </div>
            </div>

            {/* Stars */}
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < t.rating
                      ? 'fill-gold-400 text-gold-400'
                      : 'text-brown-200'
                  }`}
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-brown-700 italic text-sm leading-relaxed">
              "{t.text}"
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
