import { motion } from 'framer-motion';
import { Eye, Glasses, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Eye,
    title: "Ko'z tekshiruvi",
    description:
      "Bepul ko'z tekshiruvidan foydalaning. Malakali shifokorlarimiz ko'z salomatligingizni tekshirib, sizga eng mos linzani tavsiya qiladi.",
  },
  {
    icon: Glasses,
    title: 'Linza tanlash',
    description:
      "Ko'rish darajangizga mos linzani birga tanlaymiz. Progressiv, fotoxrom va blue-light filter linzalar mavjud.",
  },
  {
    icon: ShieldCheck,
    title: 'Kafolat',
    description:
      "Barcha mahsulotlarimizga 2 yillik kafolat beramiz. Sifatimizga ishonch — bu bizning ustuvorligimiz.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function VisionGuide() {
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
          Ko'z Salomatligi — Bizning Ustuvorligimiz
        </h2>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={item}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cream-100 mb-5">
                <Icon className="w-7 h-7 text-brown-950" />
              </div>
              <h3 className="font-display text-xl text-brown-950 mb-3">
                {service.title}
              </h3>
              <p className="text-brown-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
