# rull.not.dev — Website Jasa Pembuatan Website & Aplikasi

Website jasa pembuatan website & aplikasi custom milik **rull.not.dev**, dibangun dengan **React 19**, **TypeScript**, **Tailwind CSS v4**, dan **Motion** (`motion/react`). Sepenuhnya statis (tanpa backend) sehingga bisa di-deploy gratis ke **Cloudflare Pages**, **Vercel**, atau **Netlify**.

## Struktur Proyek

```
.
├── frontend/
│   ├── index.html                   # Meta SEO & Open Graph
│   ├── public/
│   │   ├── logo.jpg, profile.jpg    # Aset logo & profil
│   │   ├── projects/                # Screenshot 14 proyek live
│   │   ├── robots.txt               # Petunjuk crawler mesin pencari
│   │   └── sitemap.xml              # Peta situs
│   ├── vite.config.ts               # Konfigurasi Vite + manualChunks
│   └── src/
│       ├── data/siteConfig.ts       # KONFIGURASI UTAMA (brand, kontak, layanan, harga, proyek, FAQ)
│       ├── lib/ease.ts              # Kurva fisika spring Motion UI
│       ├── components/              # Navbar gaya iPhone, TechIcon, MotionPrimitives, Modal Detail
│       └── sections/                # Hero, Layanan, Portofolio, Alur Kerja, Harga + Preview Modal, Tentang + FAQ, Form Order
└── README.md
```

## Menjalankan Secara Lokal

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build & Deploy ke Cloudflare Pages

```bash
cd frontend
npm run build
```

Upload folder `frontend/dist` ke Cloudflare Pages (atau sambungkan repo Git dengan Build Command `npm run build`, Build Output Directory `dist`, Root Directory `frontend`).

## Mengubah Konten, Harga & Kontak (WhatsApp / Telegram / Email)

Seluruh teks, paket harga, daftar proyek, FAQ, nomor WhatsApp (`whatsappNumber`), username Telegram, dan Email dapat diubah langsung di `frontend/src/data/siteConfig.ts`.
