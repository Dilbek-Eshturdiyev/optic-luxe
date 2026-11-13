import { motion } from 'framer-motion';
import { storeInfo } from '../../data/products';

const stats = [
  { value: storeInfo.stats.customers, label: 'Mamnun mijozlar' },
  { value: storeInfo.stats.products, label: 'Mahsulotlar' },
  { value: storeInfo.stats.years, label: 'Yillik tajriba' },
  { value: storeInfo.stats.cities, label: 'Shahar' },
];

export default function AboutStore() {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-cream-100 rounded-3xl p-8 md:p-14">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl text-brown-950 mb-6">
              Bizning Hikoyamiz
            </h2>
            <div className="space-y-4 text-brown-700 leading-relaxed">
              <p>
                OPTIC LUXE 2019-yildan beri O'zbekistonda premium ko'zoynak
                sohasida xizmat ko'rsatib kelmoqda. Biz nafaqat ko'zoynaklar
                sotamiz — biz nafis uslub va aniq ko'rishni birlashtirgan
                tajribani taqdim etamiz.
              </p>
              <p>
                Har bir modelimiz dunyoning eng yaxshi ishlab chiqaruvchilaridan
                tanlangan, sifatli materiallar va zamonaviy texnologiyalar bilan
                yaratilgan. Bizning maqsadimiz — har bir mijozga o'ziga mos
                mukammal ko'zoynakni topish.
              </p>
              <p>
                Bugungi kunga qadar 15,000 dan ortiq mamnun mijozlarga xizmat
                ko'rsatganimiz bilan faxrlanamiz va O'zbekistonning 12 shahrida
                ishonchli do'konlarimiz mavjud.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="font-display text-4xl text-brown-950">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-brown-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80"
              alt="OPTIC LUXE do'koni"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
