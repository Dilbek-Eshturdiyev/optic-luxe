import React from 'react';
import { storeInfo } from '../data/products';
import { ShieldCheck, Sparkles, Award, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      {/* Hero Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold text-gold-600 tracking-[0.25em] uppercase italic">
          Biz Haqimizda & Falsafamiz
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-brown-950 italic">
          OPTIC LUXE: Klassik Elegantlik va Zamonaviy Optometriya
        </h1>
        <p className="text-base text-brown-700 leading-relaxed italic">
          2019-yilda asos solingan OPTIC LUXE — o'zbekistonlik nozik did sohiblari uchun maxsus yaratilgan nufuzli optika uyi. Biz har bir ko'zoynakni shunchaki aksessuar emas, balki shaxsiy uslub va ko'z salomatligining yuksak timsoli deb bilamiz.
        </p>
      </div>

      {/* Visual story */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl overflow-hidden border border-brown-200 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80"
            alt="OPTIC LUXE Salon"
            className="w-full h-[420px] object-cover"
          />
        </div>
        <div className="space-y-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brown-950 italic">
            Nega Aynan Old Money Estetikasi?
          </h2>
          <p className="text-sm md:text-base text-brown-700 leading-relaxed italic">
            Biz shovqinli logotiplar va o'tkinchi trendlar o'rniga, abadiy klassika, oliyjanob ranglar va aslzodalar uslubiga tayanmiz. Qo'lda sayqallangan italyan asetati, yapon titani va 18 karatli oltin qoplamali ramkalarimiz sizning maqomingizni so'zsiz ifodalaydi.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-gold-600 shrink-0" />
              <span className="text-sm font-semibold text-brown-900 italic">
                Har bir ko'zoynak xalqaro sertifikat va 2 yillik kafolatga ega
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0" />
              <span className="text-sm font-semibold text-brown-900 italic">
                Shaxsiy dioptriya va ko'rish qobiliyatiga 100% moslashtirilgan linzalar
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-gold-600 shrink-0" />
              <span className="text-sm font-semibold text-brown-900 italic">
                Foizsiz va qulay muddatli to'lov (nasiya) tizimi
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact & Boutique Details */}
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-brown-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <MapPin className="w-6 h-6 text-gold-600 shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-brown-950 italic text-base">
                Manzilimiz
              </h4>
              <p className="text-xs text-brown-600 mt-1 italic">
                {storeInfo.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-gold-600 shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-brown-950 italic text-base">
                Aloqa Uchun
              </h4>
              <p className="text-xs text-brown-600 mt-1 italic">
                {storeInfo.phone}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="w-6 h-6 text-gold-600 shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-brown-950 italic text-base">
                Ish Vaqtimiz
              </h4>
              <p className="text-xs text-brown-600 mt-1 italic">
                {storeInfo.workingHours}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="w-6 h-6 text-gold-600 shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-brown-950 italic text-base">
                Elektron Pochta
              </h4>
              <p className="text-xs text-brown-600 mt-1 italic">
                {storeInfo.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
