# OPTIC LUXE — Premium Ko'zoynaklar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dilbek.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://dilbek.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

> **Old money** uslubidagi premium ko'zoynaklar onlayn do'koni.

**Sayt:** [https://dilbek.vercel.app](https://dilbek.vercel.app)

---

## Sayt haqida

**OPTIC LUXE** — Hashamatli, "old money" estetikasidagi ko'zoynaklar kolleksiyasini taqdim etuvchi zamonaviy onlayn do'kon. Sayt krem va oltin ranglar palitrasi, nafis tipografiya (Cormorant Garamond, Playfair Display, Inter) va suzuvchi Dock navigatsiyasi bilan ishlangan.

Sayt to'liq o'zbek tilida va barcha qurilmalarda (mobil, planshet, desktop) qulay ishlaydi.

## Asosiy funksiyalar

- **Katalog** — 12 ta mahsulot, qidiruv, kategoriya (Quyosh, Optik, Sport, Fashion, Bolalar), saralash va ko'rish darajasi filtri
- **Mahsulot sahifasi** — batafsil ma'lumot, rang tanlash, sharhlar va o'xshash mahsulotlar
- **Virtual Try-On** — ko'zoynakni veb-kamera orqali yuzga kiyib ko'rish
- **Dioptriya testi** — ko'rish darajasini aniqlash uchun interaktiv quiz
- **Bo'lib to'lash kalkulyatori** — oylik to'lovni hisoblash
- **Savat** — mahsulot qo'shish, miqdorni o'zgartirish, chekni ko'rish
- **Ro'yxatdan o'tish / kirish** — profil va buyurtmalar tarixi
- **Admin panel** — mahsulotlar, inventar, analitika va daromad statistikasi

## Sahifalar

| Yo'l | Tavsif |
| --- | --- |
| `/` | Bosh sahifa |
| `/shop` | Katalog |
| `/product/:id` | Mahsulot sahifasi |
| `/about` | Do'kon haqida |
| `/auth` | Kirish / ro'yxatdan o'tish |
| `/profile` | Foydalanuvchi profili |
| `/admin` | Admin panel |

## Texnologiyalar

| Texnologiya | Versiya | Vazifasi |
| --- | --- | --- |
| React | 18 | Interfeys |
| Vite | 6 | Yuklash va yig'ish |
| Tailwind CSS | 3 | Dizayn va stillar |
| React Router | 7 | Marshrutlash |
| Framer Motion | 11 | Animatsiyalar |
| Lucide React | — | Ikonkalar |
| Recharts | 2 | Analitika grafiklari |

## Skrinshotlar

### Bosh sahifa
![Bosh sahifa](screenshots/home.png)

### Katalog
![Katalog](screenshots/shop.png)

### Mahsulot sahifasi
![Mahsulot sahifasi](screenshots/product.png)

### Do'kon haqida
![Do'kon haqida](screenshots/about.png)

## Lokal ishga tushirish

```bash
# Repository'ni klonlash
git clone https://github.com/Dilbek-Eshturdiyev/optic-luxe.git
cd optic-luxe

# Kutubxonalarni o'rnatish
npm install

# Ishlab chiqish serveri (http://localhost:5173)
npm run dev

# Production uchun yig'ish
npm run build

# Yig'ilgan natijani ko'rish
npm run preview
```

## Deploy

Sayt **Vercel**'da joylashgan: [dilbek.vercel.app](https://dilbek.vercel.app)

Yangi o'zgarishlarni `main` branchga yuborish kifoya — Vercel avtomatik ravishda qayta deploy qiladi.

## Muallif

**Dilbek Eshturdiyev**

- GitHub: [@Dilbek-Eshturdiyev](https://github.com/Dilbek-Eshturdiyev)
- Sayt: [dilbek.vercel.app](https://dilbek.vercel.app)
