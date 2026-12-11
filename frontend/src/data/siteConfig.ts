export type Lang = "id" | "en";
export type ProjectCategory = "all" | "platform" | "web" | "landing";

export interface BrandInfo {
  name: string;
  tagline: string;
  location: string;
  rolesId: string[];
  rolesEn: string[];
  heroNeedsId: string[];
  heroNeedsEn: string[];
  githubUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  telegramUrl: string;
  telegramHandle: string;
  email: string;
  whatsappNumber: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  url: string;
  summary: string;
  summaryId: string;
  category: Exclude<ProjectCategory, "all">;
  stack: string[];
  featured?: boolean;
  image: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
  tags: string[];
}

export interface PlanDetailItem {
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
}

export interface PricingPlan {
  id: string;
  nameId: string;
  nameEn: string;
  descId: string;
  descEn: string;
  price: string;
  unitId: string;
  unitEn: string;
  featured?: boolean;
  badgeId?: string;
  badgeEn?: string;
  idealForId: string;
  idealForEn: string;
  deliveryId: string;
  deliveryEn: string;
  revisionsId: string;
  revisionsEn: string;
  featuresId: string[];
  featuresEn: string[];
  pageStructureId: string[];
  pageStructureEn: string[];
  details: PlanDetailItem[];
}

export interface FaqItem {
  id: string;
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

export interface SitePayload {
  brand: BrandInfo;
  technologies: string[];
  projects: ProjectItem[];
  services: ServiceItem[];
  plans: PricingPlan[];
  faqs: FaqItem[];
}

export interface InquiryInput {
  name: string;
  businessName: string;
  projectType: string;
  budgetRange: string;
  referenceUrl?: string;
  contactChannel: "telegram" | "whatsapp" | "email";
  message: string;
}

export interface InquiryResponse {
  id: string;
  redirectUrl: string;
}

export const defaultSiteConfig: SitePayload = {
  brand: {
    name: "rull.not.dev",
    tagline: "Jasa Pembuatan Website & Aplikasi",
    location: "Indonesia",
    rolesId: [
      "Jasa Pembuatan Website",
      "Jasa Web App Custom",
      "Landing Page & Toko Online",
      "Full Stack Developer",
    ],
    rolesEn: [
      "Website Development Service",
      "Custom Web App Builder",
      "Landing Pages & Online Stores",
      "Full Stack Developer",
    ],
    heroNeedsId: [
      "bisnis Anda",
      "toko online",
      "UMKM & kafe",
      "web app custom",
      "sekolah & instansi",
    ],
    heroNeedsEn: [
      "your business",
      "online stores",
      "local brands",
      "custom web apps",
      "schools & teams",
    ],
    githubUrl: "https://github.com/rulloficial1-notdev",
    instagramUrl: "https://www.instagram.com/rull.not.dev_",
    tiktokUrl: "https://www.tiktok.com/@rullnotdev",
    telegramUrl: "https://t.me/vexronpay",
    telegramHandle: "@vexronpay",
    email: "sahrulxynzp@gmail.com",
    whatsappNumber: "6283875604508",
  },
  technologies: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "PHP",
    "Cloudflare Pages",
  ],
  projects: [
    {
      id: "smm-vexronpay",
      title: "VexronPay SMM",
      domain: "smm.vexronpay.my.id",
      url: "https://smm.vexronpay.my.id/",
      summary:
        "Social media marketing panel with automated order processing, balance management, and service catalog.",
      summaryId:
        "Panel social media marketing dengan proses order otomatis, manajemen saldo, dan katalog layanan.",
      category: "platform",
      stack: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
      featured: true,
      image: "/projects/smm-vexronpay.png",
    },
    {
      id: "nokos-vexronpay",
      title: "VexronPay Nokos",
      domain: "nokos.vexronpay.my.id",
      url: "https://nokos.vexronpay.my.id/",
      summary:
        "Virtual number (OTP) ordering platform with real-time status tracking and instant delivery.",
      summaryId:
        "Platform pemesanan nomor virtual (OTP) dengan pelacakan status real-time dan pengiriman instan.",
      category: "platform",
      stack: ["React", "TypeScript", "API Integration"],
      featured: true,
      image: "/projects/nokos-vexronpay.jpg",
    },
    {
      id: "perpustakaan-smk11",
      title: "Perpustakaan SMK 11",
      domain: "perpustakaan-smk11.pages.dev",
      url: "https://perpustakaan-smk11.pages.dev",
      summary:
        "Digital school library portal for browsing book catalogs, borrowing records, and student access.",
      summaryId:
        "Portal perpustakaan digital sekolah untuk mencari katalog buku, riwayat peminjaman, dan akses siswa.",
      category: "web",
      stack: ["React", "Tailwind CSS", "Cloudflare Pages"],
      featured: true,
      image: "/projects/perpustakaan-smk11.jpg",
    },
    {
      id: "kasku-karate",
      title: "Kasku Karate",
      domain: "kasku-karate.pages.dev",
      url: "https://kasku-karate.pages.dev",
      summary:
        "Treasury and member dues management web app built for a karate dojo.",
      summaryId:
        "Aplikasi web pengelolaan kas dan iuran anggota untuk ekstrakurikuler karate.",
      category: "web",
      stack: ["React", "TypeScript", "Cloudflare Pages"],
      featured: true,
      image: "/projects/kasku-karate.jpg",
    },
    {
      id: "vexronpay-pesanan",
      title: "VexronPay Pesanan",
      domain: "vexronpay-pesanan-4my-3ok.pages.dev",
      url: "https://vexronpay-pesanan-4my-3ok.pages.dev",
      summary:
        "Order tracking and transaction status interface for VexronPay services.",
      summaryId:
        "Antarmuka pelacakan pesanan dan status transaksi untuk layanan VexronPay.",
      category: "platform",
      stack: ["React", "Tailwind CSS", "Cloudflare Pages"],
      image: "/projects/vexronpay-pesanan.png",
    },
    {
      id: "vexronpay-bot",
      title: "VexronPay Bot",
      domain: "vexronpay-bot.pages.dev",
      url: "https://vexronpay-bot.pages.dev",
      summary: "Landing and control interface for VexronPay automated bot services.",
      summaryId:
        "Halaman landing dan kontrol untuk layanan bot otomatis VexronPay.",
      category: "platform",
      stack: ["TypeScript", "Node.js", "Cloudflare Pages"],
      image: "/projects/vexronpay-bot.png",
    },
    {
      id: "vexronpay-download",
      title: "VexronPay Download",
      domain: "vexronpay-download.pages.dev",
      url: "https://vexronpay-download.pages.dev",
      summary:
        "Dedicated download portal for VexronPay apps, tools, and release assets.",
      summaryId:
        "Portal unduhan khusus untuk aplikasi, alat, dan file rilis VexronPay.",
      category: "landing",
      stack: ["HTML", "CSS", "Cloudflare Pages"],
      image: "/projects/vexronpay-download.jpg",
    },
    {
      id: "cpi-maintenance",
      title: "CPI Maintenance",
      domain: "cpi-maintenance.pages.dev",
      url: "https://cpi-maintenance.pages.dev",
      summary:
        "Clean maintenance status page with clear downtime communication.",
      summaryId:
        "Halaman status maintenance yang bersih dengan informasi pemeliharaan yang jelas.",
      category: "landing",
      stack: ["HTML", "Tailwind CSS", "Cloudflare Pages"],
      image: "/projects/cpi-maintenance.jpg",
    },
    {
      id: "maintcat-maintenance",
      title: "Maintcat Maintenance",
      domain: "maintcat-maintennace.pages.dev",
      url: "https://maintcat-maintennace.pages.dev",
      summary:
        "Minimalist maintenance notice page with structured status updates.",
      summaryId:
        "Halaman pemberitahuan maintenance minimalis dengan pembaruan status terstruktur.",
      category: "landing",
      stack: ["HTML", "CSS", "Cloudflare Pages"],
      image: "/projects/maintcat-maintenance.jpg",
    },
    {
      id: "portfolio-arull",
      title: "Portfolio Arull",
      domain: "portfolio-arull.pages.dev",
      url: "https://portfolio-arull.pages.dev",
      summary:
        "Personal developer portfolio showcasing web projects and UI explorations.",
      summaryId:
        "Portofolio developer pribadi yang menampilkan proyek web dan eksplorasi antarmuka.",
      category: "web",
      stack: ["React", "Tailwind CSS", "Cloudflare Pages"],
      image: "/projects/portfolio-arull.jpg",
    },
    {
      id: "karate-smpn1jayanti",
      title: "Karate SMPN 1 Jayanti",
      domain: "karate-smpn1jayanti.pages.dev",
      url: "https://karate-smpn1jayanti.pages.dev",
      summary:
        "Official information and activity site for the SMPN 1 Jayanti karate extracurricular.",
      summaryId:
        "Situs informasi resmi dan kegiatan ekstrakurikuler karate SMPN 1 Jayanti.",
      category: "landing",
      stack: ["HTML", "Tailwind CSS", "Cloudflare Pages"],
      image: "/projects/karate-smpn1jayanti.jpg",
    },
    {
      id: "portofolio-team",
      title: "Portofolio Team",
      domain: "portofolio-team.pages.dev",
      url: "https://portofolio-team.pages.dev",
      summary:
        "Collaborative team showcase presenting member profiles and shared works.",
      summaryId:
        "Halaman profil tim kolaboratif yang menampilkan anggota dan karya bersama.",
      category: "web",
      stack: ["React", "Tailwind CSS", "Cloudflare Pages"],
      image: "/projects/portofolio-team.jpg",
    },
    {
      id: "tokorullcrazher",
      title: "Toko RullCrazher",
      domain: "tokorullcrazher.pages.dev",
      url: "https://tokorullcrazher.pages.dev",
      summary: "Online storefront for digital products with clean catalog browsing.",
      summaryId: "Toko online produk digital dengan tampilan katalog yang rapi.",
      category: "platform",
      stack: ["React", "Tailwind CSS", "Cloudflare Pages"],
      featured: true,
      image: "/projects/tokorullcrazher.jpg",
    },
    {
      id: "nuraeni-travelumroh",
      title: "Nuraeni Travel Umroh",
      domain: "nuraeni.travelumroh.store",
      url: "https://nuraeni.travelumroh.store",
      summary:
        "Travel & Umroh service website featuring package details and booking inquiries.",
      summaryId:
        "Website layanan Travel & Umroh dengan detail paket dan pemesanan.",
      category: "landing",
      stack: ["HTML", "CSS", "JavaScript"],
      featured: true,
      image: "/projects/nuraeni-travelumroh.jpg",
    },
  ],
  services: [
    {
      id: "landing",
      number: "01",
      titleId: "Landing Page & Company Profile",
      titleEn: "Landing Page & Company Profile",
      descId:
        "Halaman promosi produk, profil usaha, travel, sekolah, atau komunitas yang rapi di HP, cepat dibuka, dan langsung mengarahkan pengunjung ke kontak Anda.",
      descEn:
        "Product promo pages, business profiles, travel, school, or community sites that look sharp on mobile, load fast, and convert visitors.",
      tags: ["UMKM", "Travel", "Sekolah", "Portofolio"],
    },
    {
      id: "store",
      number: "02",
      titleId: "Toko Online & Katalog Digital",
      titleEn: "Online Store & Digital Catalog",
      descId:
        "Etalase produk fisik maupun digital lengkap dengan pencarian, filter kategori, dan alur pemesanan langsung ke Telegram, WhatsApp, atau sistem checkout.",
      descEn:
        "Physical or digital storefronts with search, category filters, and direct order routing to Telegram, WhatsApp, or custom checkout.",
      tags: ["Produk Digital", "Katalog", "Checkout"],
    },
    {
      id: "platform",
      number: "03",
      titleId: "Panel, Sistem Kas & Web App",
      titleEn: "Panels, Treasury & Custom Web Apps",
      descId:
        "Aplikasi web dengan alur kerja khusus seperti panel SMM/OTP, pelacakan status pesanan, portal perpustakaan, manajemen kas, dan integrasi API.",
      descEn:
        "Custom web applications including SMM/OTP panels, order tracking interfaces, library portals, dues management, and API integrations.",
      tags: ["Panel", "API Integration", "Node.js / PHP"],
    },
    {
      id: "redesign",
      number: "04",
      titleId: "Redesign & Deploy Cloudflare",
      titleEn: "Redesign & Cloudflare Deployment",
      descId:
        "Perbarui tampilan website lama menjadi desain minimalis modern lengkap dengan animasi halus, domain custom, SSL, dan hosting cepat.",
      descEn:
        "Refresh legacy websites into clean minimalist interfaces with smooth animations, custom domains, SSL, and fast edge hosting.",
      tags: ["UI Redesign", "SEO Dasar", "Cloudflare Pages"],
    },
  ],
  plans: [
    {
      id: "paket-pelajar",
      nameId: "Paket Pelajar / Starter",
      nameEn: "Student / Starter Pack",
      descId:
        "Paket ramah dana pelajar untuk tugas sekolah/kuliah, link bio, portofolio pribadi, atau acara organisasi.",
      descEn:
        "Student-friendly package for school projects, bio links, personal portfolios, or club/event pages.",
      price: "Rp250rb",
      unitId: "mulai dari",
      unitEn: "starting from",
      badgeId: "Dana Pelajar",
      badgeEn: "Student Price",
      idealForId:
        "Pelajar SMK/SMA, mahasiswa, portofolio pribadi, ekstrakurikuler, panitia event, atau link bio kreator",
      idealForEn:
        "High school/college students, personal portfolios, school clubs, event committees, or creator bio links",
      deliveryId: "1–2 hari kerja",
      deliveryEn: "1–2 business days",
      revisionsId: "1x revisi teks & warna",
      revisionsEn: "1x text & color revision",
      featuresId: [
        "1 halaman ringkas rapi dari base layout modern pilihan Anda",
        "Tampilan responsif nyaman dibuka dari HP maupun laptop",
        "Tombol tautan sosial media, Telegram, atau WhatsApp",
        "Gratis online di Cloudflare Pages (*.pages.dev) + HTTPS",
        "Cocok untuk presentasi tugas, portofolio, atau profil ekskul",
      ],
      featuresEn: [
        "1 clean single-page layout from your chosen modern base style",
        "Responsive layout that looks neat on mobile and desktop",
        "Direct link buttons for social media, Telegram, or WhatsApp",
        "Free hosting on Cloudflare Pages (*.pages.dev) + HTTPS",
        "Ideal for school project demos, portfolios, or club profiles",
      ],
      pageStructureId: [
        "01 · Header Minimalis & Hero (Nama / Judul + Deskripsi Singkat)",
        "02 · Bagian Profil / Tentang & Daftar Keahlian atau Kegiatan",
        "03 · Galeri Karya / Daftar Tautan Utama (Link Bio)",
        "04 · Footer Kontak & Sosial Media",
      ],
      pageStructureEn: [
        "01 · Minimal Header & Hero (Name / Title + Short Intro)",
        "02 · About / Profile & Skills or Activity List",
        "03 · Project Cards or Primary Links Grid",
        "04 · Contact & Social Media Footer",
      ],
      details: [
        {
          titleId: "Cepat Jadi & Ramah Kantong",
          titleEn: "Fast Turnaround & Budget Friendly",
          descId:
            "Menggunakan sistem komponen modular sehingga bisa selesai dalam 1–2 hari kerja dengan biaya khusus pelajar Rp250rb.",
          descEn:
            "Built on clean modular components so it ships in 1–2 business days at a student-friendly Rp250rb starting rate.",
        },
        {
          titleId: "Langsung Online Tanpa Sewa Hosting",
          titleEn: "Live Online With Zero Hosting Cost",
          descId:
            "Sudah termasuk deploy gratis di Cloudflare Pages (*.pages.dev) lengkap dengan gembok HTTPS aman dan source code.",
          descEn:
            "Includes free deployment on Cloudflare Pages (*.pages.dev) with HTTPS SSL and full source files.",
        },
        {
          titleId: "Struktur Rapi & Mudah Diedit",
          titleEn: "Clean Structure & Easy Edits",
          descId:
            "Teks, foto, dan link tersusun di file konfigurasi sederhana sehingga Anda bisa memperbarui isinya sendiri kapan saja.",
          descEn:
            "Text, photos, and links live in a clean config file so you can update content anytime.",
        },
      ],
    },
    {
      id: "landing-page",
      nameId: "Landing Page",
      nameEn: "Landing Page",
      descId:
        "Website 1 halaman penuh untuk promosi produk, jasa, profil usaha, atau link bio iklan.",
      descEn:
        "Single full-length page for product promos, service profiles, or ad bio links.",
      price: "Rp500rb",
      unitId: "mulai dari",
      unitEn: "starting from",
      idealForId: "UMKM baru, jasa freelance, promo produk, event, atau link bio Instagram/TikTok",
      idealForEn: "New businesses, freelancers, product promos, events, or IG/TikTok bio links",
      deliveryId: "2–5 hari kerja",
      deliveryEn: "2–5 business days",
      revisionsId: "2x revisi tampilan & teks",
      revisionsEn: "2x design & copy revisions",
      featuresId: [
        "1 halaman penuh desain custom (bukan template pasaran)",
        "Tampilan rapi otomatis di HP, tablet & laptop",
        "Tombol order & konsultasi langsung ke Telegram / WhatsApp",
        "Gratis deploy online + gembok aman HTTPS (SSL)",
        "Termasuk 2x revisi sampai tampilan pas",
      ],
      featuresEn: [
        "1 full custom-designed page (no generic templates)",
        "Responsive layout across mobile, tablet & desktop",
        "Direct order & inquiry buttons to Telegram / WhatsApp",
        "Free online hosting + HTTPS SSL security",
        "Includes 2x revisions until it fits your brand",
      ],
      pageStructureId: [
        "01 · Navbar & Hero (Judul Usaha + Tombol Order Cepat)",
        "02 · Layanan / Keunggulan Produk Utama",
        "03 · Galeri Foto atau Testimoni Pelanggan",
        "04 · Tanya Jawab (FAQ) & Footer Kontak Telegram/WA",
      ],
      pageStructureEn: [
        "01 · Navbar & Hero (Brand Headline + Quick Order CTA)",
        "02 · Core Services / Product Benefits",
        "03 · Photo Gallery or Client Highlights",
        "04 · FAQ & Contact Footer (Telegram / WA)",
      ],
      details: [
        {
          titleId: "Struktur Halaman Lengkap",
          titleEn: "Complete Page Structure",
          descId:
            "Terdiri dari Hero (judul utama + CTA), bagian Keunggulan/Layanan, Galeri atau Testimoni singkat, FAQ, dan Footer kontak.",
          descEn:
            "Includes Hero headline + CTA, Benefits/Services section, Gallery or Testimonials, FAQ, and Contact Footer.",
        },
        {
          titleId: "Siap Iklan & Media Sosial",
          titleEn: "Ad & Social Media Ready",
          descId:
            "Pemuatan halaman ringan agar pengunjung dari iklan Instagram, TikTok, atau Google tidak kabur karena lemot.",
          descEn:
            "Lightweight loading so visitors arriving from Instagram, TikTok, or Google ads stay engaged.",
        },
        {
          titleId: "Hosting Gratis & Kode Milik Anda",
          titleEn: "Free Hosting & Full Source Ownership",
          descId:
            "Dihosting gratis di Cloudflare Pages dengan link pratinjau cepat, dan seluruh file kode diserahkan ke Anda.",
          descEn:
            "Hosted free on Cloudflare Pages with fast edge delivery, plus full source files handed over to you.",
        },
      ],
    },
    {
      id: "website-usaha",
      nameId: "Website Usaha & Katalog",
      nameEn: "Business & Catalog Site",
      descId:
        "Website multi-bagian dengan etalase produk/jasa, pencarian cepat, dan formulir pemesanan.",
      descEn:
        "Multi-section website with product/service catalog, instant search, and order inquiry form.",
      price: "Rp1,2jt",
      unitId: "mulai dari",
      unitEn: "starting from",
      featured: true,
      badgeId: "Populer",
      badgeEn: "Popular",
      idealForId: "Kafe, toko online, travel umroh, klinik, sekolah, atau company profile bisnis",
      idealForEn: "Cafes, online stores, travel agencies, clinics, schools, or company profiles",
      deliveryId: "5–10 hari kerja",
      deliveryEn: "5–10 business days",
      revisionsId: "3x revisi desain & fitur",
      revisionsEn: "3x design & feature revisions",
      featuresId: [
        "Halaman lengkap: beranda, katalog produk, detail & tentang usaha",
        "Fitur cari produk & filter kategori biar pembeli mudah pilih",
        "Formulir pesan otomatis masuk ke Telegram / WhatsApp / Email",
        "Pilihan tema Dark/Light & bahasa ID/EN (opsional)",
        "SEO dasar agar bisnis lebih mudah muncul di Google",
      ],
      featuresEn: [
        "Complete sections: home, product catalog, detail modal & about",
        "Built-in search & category filters so customers browse easily",
        "Order form formatted straight to Telegram / WhatsApp / Email",
        "Dark/Light theme switch & bilingual ID/EN support (optional)",
        "Foundational SEO setup so your business shows up on Google",
      ],
      pageStructureId: [
        "01 · Navbar Kapsul + Hero Profil Usaha",
        "02 · Etalase Katalog Produk + Pencarian & Filter Kategori",
        "03 · Modal Detail Produk (Foto, Harga, Spesifikasi)",
        "04 · Bagian Tentang Usaha + FAQ Interaktif",
        "05 · Form Pemesanan Otomatis ke Telegram / WhatsApp / Email",
      ],
      pageStructureEn: [
        "01 · Pill Navbar + Business Hero",
        "02 · Product Catalog Grid + Search & Category Filters",
        "03 · Product Detail Modal (Photo, Price, Specs)",
        "04 · About Business + Interactive FAQ",
        "05 · Auto-Formatted Order Form to Telegram / WhatsApp / Email",
      ],
      details: [
        {
          titleId: "Etalase Katalog & Modal Detail",
          titleEn: "Catalog Showcase & Detail Preview",
          descId:
            "Pelanggan bisa mencari produk/layanan, memfilter kategori, dan mengklik kartu untuk melihat foto, spesifikasi, dan harga sebelum memesan.",
          descEn:
            "Customers can search items, filter by category, and click cards to inspect photos, specs, and pricing before ordering.",
        },
        {
          titleId: "Pesan Terstruktur Otomatis",
          titleEn: "Structured Order Routing",
          descId:
            "Saat pembeli mengisi form order, pesan otomatis rapi berisi nama, produk yang dipilih, dan catatan langsung ke chat Anda.",
          descEn:
            "Submitted orders automatically format customer name, selected item, and notes directly into your chat.",
        },
        {
          titleId: "Panduan Ubah Harga & Produk",
          titleEn: "Easy Content & Price Updates",
          descId:
            "Data produk, harga, dan foto disimpan terpusat di satu file konfigurasi lengkap dengan panduan agar mudah diperbarui kapan saja.",
          descEn:
            "Products, prices, and photos live in one clean configuration file with a guide so updates are effortless.",
        },
      ],
    },
    {
      id: "panel-webapp",
      nameId: "Panel & Web App Custom",
      nameEn: "Panel & Custom Web App",
      descId:
        "Aplikasi web dengan alur kerja khusus, integrasi API, dashboard admin, atau sistem backend Node.js.",
      descEn:
        "Custom web apps with tailored workflows, API integrations, admin dashboards, or Node.js backends.",
      price: "Rp2,5jt",
      unitId: "mulai dari",
      unitEn: "starting from",
      idealForId: "Panel SMM/PPOB, portal sekolah, aplikasi kas/anggota, atau sistem bisnis custom",
      idealForEn: "SMM/PPOB panels, school portals, treasury/member apps, or custom business tools",
      deliveryId: "Menyesuaikan fitur",
      deliveryEn: "Based on feature scope",
      revisionsId: "Revisi bertahap per modul",
      revisionsEn: "Milestone-based revisions",
      featuresId: [
        "Aplikasi full-stack: tampilan React modern + backend Node.js / PHP",
        "Fitur custom: login user, riwayat transaksi, cek status, atau dashboard",
        "Integrasi API pihak ketiga, payment gateway, atau bot Telegram",
        "Performa cepat & keamanan data terjaga untuk traffic tinggi",
        "Dokumentasi teknis + bantuan deploy ke server/VPS",
      ],
      featuresEn: [
        "Full-stack app: modern React frontend + Node.js / PHP backend",
        "Custom features: user login, transaction history, status tracking, or dashboard",
        "Third-party API, payment gateway, or Telegram bot integrations",
        "Fast performance & secure architecture built for scale",
        "Technical documentation + VPS/server deployment assistance",
      ],
      pageStructureId: [
        "01 · Halaman Login / Autentikasi & Role User",
        "02 · Dashboard Ringkasan Data & Status Real-Time",
        "03 · Modul Transaksi / Order / Manajemen Katalog",
        "04 · Integrasi REST API, Webhook, atau Bot Telegram",
      ],
      pageStructureEn: [
        "01 · Login / Auth & Role Access",
        "02 · Real-Time Summary & Status Dashboard",
        "03 · Order / Transaction / Catalog Management Modules",
        "04 · REST API, Webhook, or Telegram Bot Integration",
      ],
      details: [
        {
          titleId: "Backend Cepat & Stabil (Node.js / PHP)",
          titleEn: "Fast & Reliable Backend (Node.js / PHP)",
          descId:
            "Menggunakan Node.js atau PHP untuk menangani API, validasi input, pelacakan pesanan, dan koneksi database dengan stabil.",
          descEn:
            "Built with Node.js or PHP to handle APIs, validation, order tracking, and database operations reliably.",
        },
        {
          titleId: "Otomasi & Integrasi API",
          titleEn: "Automation & API Integration",
          descId:
            "Bisa dihubungkan ke provider eksternal, notifikasi bot Telegram otomatis, maupun webhook transaksi secara real-time.",
          descEn:
            "Connects cleanly to external providers, automated Telegram bot alerts, or real-time transaction webhooks.",
        },
        {
          titleId: "Pengujian & Serah Terima Penuh",
          titleEn: "Testing & Full Handover",
          descId:
            "Setiap fitur diuji langsung sebelum rilis, dan Anda mendapatkan seluruh repository kode beserta panduan menjalankan di server.",
          descEn:
            "Every module is tested before launch, and you receive the full codebase with server deployment instructions.",
        },
      ],
    },
  ],
  faqs: [
    {
      id: "faq-1",
      questionId: "Berapa lama proses pembuatan website sampai online?",
      questionEn: "How long does it take until the website is live?",
      answerId:
        "Landing page umumnya selesai 2-5 hari, website usaha/katalog 5-10 hari, sedangkan panel atau web app custom menyesuaikan jumlah fitur dan integrasi API.",
      answerEn:
        "Landing pages typically take 2-5 days, business/catalog sites 5-10 days, while custom panels or web apps depend on feature complexity and API integrations.",
    },
    {
      id: "faq-2",
      questionId: "Apakah bisa lihat progres sebelum website dirilis?",
      questionEn: "Can I preview the progress before launch?",
      answerId:
        "Bisa. Setiap proyek saya buatkan link pratinjau langsung di Cloudflare Pages agar Anda bisa cek tampilannya dari HP maupun laptop dan meminta revisi.",
      answerEn:
        "Yes. Every project gets a live preview link on Cloudflare Pages so you can review it on mobile or desktop and request revisions.",
    },
    {
      id: "faq-3",
      questionId: "Bagaimana kalau saya belum punya domain atau hosting?",
      questionEn: "What if I don't have a domain or hosting yet?",
      answerId:
        "Untuk website frontend/statis bisa langsung di-host gratis dan cepat di Cloudflare Pages. Jika ingin pakai domain sendiri (.com / .my.id / .store), saya bantu proses pembelian dan penyambungannya.",
      answerEn:
        "Frontend/static websites can be hosted fast and free on Cloudflare Pages. If you want a custom domain (.com / .my.id / .store), I can assist with setup and DNS.",
    },
    {
      id: "faq-4",
      questionId: "Bagaimana cara pemesanan dan pembayarannya?",
      questionEn: "How do ordering and payment work?",
      answerId:
        "Kita diskusi kebutuhan lewat Telegram, Email, atau WhatsApp. Setelah struktur dan harga disepakati, pengerjaan dimulai dengan DP di awal dan pelunasan saat website siap online.",
      answerEn:
        "We discuss your requirements via Telegram, Email, or WhatsApp. Once scope and pricing are agreed, work starts with an upfront deposit and final payment upon launch.",
    },
  ],
};

export function buildOrderRedirectUrl(
  brand: BrandInfo,
  input: InquiryInput
): string {
  const lines = [
    `Halo ${brand.name}, saya ingin pesan jasa pembuatan website.`,
    "",
    `Nama: ${input.name.trim()}`,
  ];
  if (input.businessName.trim()) {
    lines.push(`Usaha/Brand: ${input.businessName.trim()}`);
  }
  lines.push(`Paket/Jenis: ${input.projectType}`);
  if (input.budgetRange) {
    lines.push(`Budget: ${input.budgetRange}`);
  }
  if (input.referenceUrl && input.referenceUrl.trim()) {
    lines.push(`Referensi: ${input.referenceUrl.trim()}`);
  }
  lines.push("", input.message.trim());

  const bodyText = lines.join("\n");

  if (input.contactChannel === "whatsapp" && brand.whatsappNumber) {
    return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
      bodyText
    )}`;
  }

  if (input.contactChannel === "email") {
    const subject = encodeURIComponent(
      `Order Jasa Website (${input.projectType}) — ${input.name.trim()}`
    );
    return `mailto:${brand.email}?subject=${subject}&body=${encodeURIComponent(
      bodyText
    )}`;
  }

  return `${brand.telegramUrl}?text=${encodeURIComponent(bodyText)}`;
}

export function createOrderRedirect(
  brand: BrandInfo,
  input: InquiryInput
): InquiryResponse {
  return {
    id: `order-${Date.now()}`,
    redirectUrl: buildOrderRedirectUrl(brand, input),
  };
}
