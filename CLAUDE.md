# Project: ichanz.web.id

Landing page portofolio dan jasa pembuatan website **ichanz.web.id**.
Positioning: studio web independen yang cepat, rapi, responsif, dan gampang diajak ngobrol untuk UMKM, bisnis lokal, dan personal brand.

## Tech Stack & Arsitektur
- **Single-page landing** (tanpa backend, tanpa database, tanpa login).
- Gunakan **Vite + React + Tailwind CSS** (atau HTML + Tailwind jika lebih ringan).
- **Mobile-first**: mayoritas pengunjung datang dari TikTok, Instagram, dan WhatsApp di layar HP.
- Bahasa antarmuka: **Bahasa Indonesia** yang santai, jelas, dan profesional.
- Siap deploy ke **Vercel** (static build).

## Identitas Visual & Palet Warna
- **Primary Navy**: `#163A6B` (headline utama, header, footer)
- **Tech Blue**: `#2271B1` (aksen tombol sekunder, ikon, border aktif)
- **Ice Blue**: `#F0F6FC` (background section selang-seling)
- **Base Canvas**: `#FFFFFF` (background utama dan kartu portofolio)
- **Action CTA (WhatsApp)**: `#25D366` (khusus tombol chat WA agar langsung mencolok)
- **Teks Isi**: `#1F2937` (paragraf, hindari hitam pekat `#000000`)

## Tipografi (Google Fonts)
- **Heading & Body**: `Plus Jakarta Sans` (weights: 400, 500, 600, 700, 800)
- **Aksen Label / Badge**: `JetBrains Mono` (sedikit saja untuk tag seperti `LIVE`, `</>`, `MOBILE READY`)

## Aset Lokal (di folder `public/`)
Aset gambar akan dilampirkan manual di folder `public/`:
- `public/mascot.webp` atau `public/mascot.png` (maskot Ichan Mini Dev)
- `public/portfolio-divianda.png` (screenshot asli `divianda.my.id`)
- `public/portfolio-englizilla.png` (screenshot asli `englizilla.id`)
- `public/portfolio-bluecourse.png` (screenshot asli `bluecourse.vercel.app`)

Catatan untuk maskot: jika background gambar maskot belum transparan, samakan warna background wadahnya dengan `#F0F6FC` atau `#F8FAFC` di dalam frame rounded agar tetap menyatu rapi.

## Kontak Resmi
- **Domain**: `https://ichanz.web.id`
- **WhatsApp**: `081-252-777-143`
- **Link WA**: `https://wa.me/6281252777143?text=Halo%20ichanz.web.id,%20saya%20mau%20konsultasi%20pembuatan%20website`
- **Handle Medsos**: `@ichanz.web.id`

## Struktur Halaman (6 Section Berurutan)

### 0. Navbar (Sticky, Ringan)
- Kiri: logo teks `ichanz.web.id` dengan ikon `</>` kecil.
- Tengah/Kanan (desktop): `Portofolio`, `Harga`, `Alur Kerja`, `FAQ`.
- Tombol kanan: `Chat WA` (warna `#25D366`).

### 1. Hero Section
- Layout 2 kolom di desktop (teks kiri, maskot kanan), 1 kolom di HP (teks di atas atau ringkas).
- Badge kecil (`JetBrains Mono`): `JASA PEMBUATAN WEBSITE`
- Headline (H1): **Website Rapi & Siap Online, Mulai Rp 500 Ribu.**
- Subheadline: Solusi website responsif dan cepat untuk UMKM, bisnis lokal, dan personal brand. Konsultasi santai langsung dengan developernya.
- 2 Tombol CTA:
  1. `Konsultasi Gratis via WA` (hijau `#25D366`, link WA)
  2. `Lihat Portofolio` (outline navy `#163A6B`, scroll ke `#portofolio`)
- Trust strip singkat di bawah tombol: `Proses Cepat • Desain Responsif • Siap Online`

### 2. Portofolio Nyata (`#portofolio`)
- Subjudul: **Portofolio Website Nyata (Sudah Online)**
- Deskripsi: Bukan sekadar contoh desain. Semua website di bawah ini sudah aktif dan bisa langsung kamu cek.
- Grid 3 kartu (1 kolom di HP, 3 kolom di desktop). Setiap kartu punya mockup/preview screenshot asli, badge `LIVE`, ringkasan 1 kalimat, dan tombol `Cek Web` (buka tab baru `target="_blank" rel="noopener noreferrer"`):
  1. **divianda.my.id** — Label: `Studio Interaktif`
     - Deskripsi: Studio desain kebaya interaktif — 1 foto kain jadi preview desain & variasi model.
     - URL: `https://divianda.my.id`
  2. **englizilla.id** — Label: `Web App Edukasi`
     - Deskripsi: Aplikasi belajar bahasa Inggris lengkap dengan fitur placement test online.
     - URL: `https://englizilla.id`
  3. **bluecourse.vercel.app** — Label: `Platform Simulasi`
     - Deskripsi: Platform simulasi tes bahasa Inggris untuk latihan Listening, Structure, dan Reading.
     - URL: `https://bluecourse.vercel.app`

### 3. Paket Harga Ringkas (`#harga`)
- Subjudul: **Harga Bersahabat, Sesuai Kebutuhan**
- Grid 3 kartu:
  1. **Starter** — `Mulai Rp 500.000`
     - Cocok untuk: UMKM, profil usaha, personal brand.
     - Fitur: Landing page 1 halaman, desain responsif HP/laptop, tombol arah ke WhatsApp, revisi ringan.
     - CTA: `Pilih Starter` (link WA dengan pesan pre-filled).
  2. **Bisnis** — `Custom`
     - Cocok untuk: bisnis yang butuh katalog atau banyak halaman.
     - Fitur: Multi-halaman, katalog produk/layanan rapi, optimasi dasar tampilan pencarian, dukungan domain `.id` / `.com`.
     - CTA: `Tanya Harga` (link WA).
  3. **Web App** — `Custom`
     - Cocok untuk: sistem interaktif, kuis, simulasi, atau fitur khusus.
     - Fitur: Logika interaktif, alur pengguna khusus, integrasi API/database bila diperlukan.
     - CTA: `Diskusikan Ide` (link WA).

### 4. Alur Kerja (`#alur`)
- 4 langkah sederhana (grid 2x2 atau 4 kolom):
  1. **01. Chat Kebutuhan** — Ceritakan usaha atau ide websitemu lewat WhatsApp.
  2. **02. Preview Demo** — Kami buatkan link preview sementara agar bisa langsung dicek di HP.
  3. **03. Revisi Cepat** — Rapikan teks, warna, atau foto sampai benar-benar pas.
  4. **04. Online & Siap Sebar** — Domain aktif dan link siap dipasang di bio IG, TikTok, serta Google Maps.

### 5. FAQ Singkat (`#faq`)
- Accordion 4 pertanyaan:
  1. **Berapa lama proses pembuatannya?**
     Landing page Starter biasanya selesai dalam 2–4 hari kerja tergantung kelengkapan materi (teks & foto).
  2. **Apakah bisa revisi kalau ada yang kurang pas?**
     Bisa. Setiap proyek mendapat sesi revisi ringan sebelum website resmi dipublikasikan ke domain utama.
  3. **Apakah harga sudah termasuk domain dan hosting?**
     Biaya pembuatan terpisah dari perpanjangan domain tahunan (jika belum punya domain). Kami bantu pilihkan opsi yang paling hemat dan langsung dibantu setting sampai aktif.
  4. **Bagaimana sistem pembayarannya?**
     DP di awal untuk mulai pengerjaan, pelunasan setelah link preview sudah sesuai dan siap dihubungkan ke domain.

### 6. Penutup (CTA Banner) & Footer
- Banner navy `#163A6B`:
  - Headline: **Tertarik? Yuk Ngobrol Dulu, Gratis!**
  - Subteks: Punya ide website atau butuh saran paket yang pas? Langsung chat sekarang.
  - Tombol besar hijau `#25D366`: `WhatsApp: 081-252-777-143`
- Footer ringkas:
  - `© 2026 ichanz.web.id — Konsultasi Gratis • Responsif • Siap Online`
  - Tautan medsos placeholder `@ichanz.web.id` (Instagram, TikTok)
- **Floating WhatsApp Button** kecil di pojok kanan bawah (khusus memudahkan pengguna HP).

## Aturan Larangan Desain (Wajib Dipatuhi)
- **DILARANG** memakai gradien ungu / neon / warna di luar palet yang ditetapkan.
- **DILARANG** memakai teks dummy (`Lorem ipsum`). Semua copy harus Bahasa Indonesia siap tayang.
- **DILARANG** menambahkan menu, halaman, atau fitur kompleks di luar 6 section di atas.
- Pastikan kontras teks selalu tinggi, padding nyaman di layar HP (`360px`–`430px`), dan tidak ada elemen yang luber horizontal (`overflow-x-hidden`).
- Tambahkan `<title>` dan `<meta name="description">` SEO dasar di `index.html` untuk **ichanz.web.id**.
## Revisi (19 Des 2026) — menggantikan aturan di atas jika bertentangan
- **Tiga bahasa ID/EN/FR** via pilihan bahasa di navbar (teks di `src/i18n.js` dan `src/i18n-fr.js`; promo di `src/holiday.js`; `?lang=fr` memaksa bahasa). Halaman `/kelas` tetap Indonesia. Bahasa awal mengikuti bahasa browser, disimpan di localStorage.
- **Mode terang/gelap** via toggle di navbar (token warna di `src/index.css`). Awal mengikuti preferensi sistem.
- **Harga dua mata uang**: Starter Rp 500.000 ≈ USD 30 (kurs patokan sudah memperhitungkan biaya transfer antar-mata uang).
- Hero dirombak: headline baru, statistik, bubble chat, kartu situs live. Tetap tanpa gradien ungu/neon.
- Deploy: GitHub Pages dari repo publik `ichanpants/ichanz-web-id` (workflow `.github/workflows/deploy.yml`), DNS di IDwebhost.
- **Section Simulasi** (`#simulasi`, antara Portofolio dan Harga) diizinkan menggantikan larangan menambah section: simulator preview website **tanpa AI** (nama usaha, jenis, logo, 12 warna + warna sendiri, gaya huruf, tema, 13 fitur tambahan → preview instan di browser, tombol kirim pilihan ke WhatsApp). Tanpa login, tanpa backend. Warna swatch di preview adalah pilihan klien, bukan palet situs. Versi AI ditunda sampai ada permintaan nyata (butuh proxy + Turnstile + batas per IP).
- **Footer**: ikon Instagram/TikTok/Facebook ke `@ichanpants` (tanpa teks handle), counter pengunjung via abacus.jasoncameron.dev (namespace `ichanz.web.id`).
- **Toggle bahasa** memakai bendera SVG (ID/EN).
- **Portofolio** kini 6 situs: divianda.my.id, englizilla.id, bluecourse.web.id (pindah dari bluecourse.vercel.app), rahmabakery.my.id, bmjtransindo.biz.id, dan game web Laundry Kiloan (laundry-kiloan.vercel.app). Kartu menampilkan screenshot panjang halaman (`public/portfolio-*-full.webp`, lebar 900px, maks ±3000px tinggi) yang bisa di-scroll di dalam kartu; klik membuka situs di tab baru. Screenshot diambil dengan puppeteer-core + Edge headless (viewport 1280px); ambil ulang bila tampilan situs berubah.
- **Kelas Vibe Coding Roblox**: `/kelas/` dan `/kelas/syarat-ketentuan/` (Vite multi-page, komponen di `src/Kelas.jsx`, bahasa Indonesia saja). Claude hanya untuk 18+, jadi materi anak/remaja tidak boleh mengarahkan mereka membuat akun Claude.
- **Promo & tema Nataru** (`src/holiday.js`, `src/Xmas.jsx`) aktif sampai 10 Januari 2027 WIB lalu mati otomatis: Starter Rp 399.000, Bisnis & Web App diskon 10%.
- Gambar hero: `public/duo-nataru.webp` (promo) / `public/duo.webp` (normal), banner kelas `public/banner-nataru.webp`, dibuat di Gemini. Halaman kelas menampilkan game Roblox mentor (place 77837052467399, 87256806510849, dan 101574193477642, daftar `GAMES` di `src/Kelas.jsx`).
- **Intro pembuka** (`src/Intro.jsx`): beranda dan `/kelas/`, tampil **setiap** halaman dibuka (permintaan pemilik), ±3 detik, bisa dilewati, mati bila `prefers-reduced-motion` atau URL ber-hash. Klik pindah beranda ↔ kelas ditutup balok (`usePageWipe`). `roblox-jump.webp` dan `prop-*.webp` dibuat di Canva. Harga workshop SMA/SMK/sekolah mulai Rp 500.000 (negotiable). Ilustrasi `step-1..4.webp` dan `faq.webp` dibuat di Gemini.
- **Kabar baru** (`src/news.js`, tiga bahasa): satu kartu di bawah hero untuk karya terbaru; ganti isinya tiap ada rilis, isi `null` untuk menyembunyikan.
- **Pratinjau link (WA/medsos)**: `public/og-home.jpg` dan `public/og-kelas.jpg` (1200x630, di bawah 300 KB). Kalau gambarnya diganti, ganti juga nama filenya karena WhatsApp menyimpan cache.
- **Analytics**: Cloudflare Web Analytics (negara, sumber, halaman) lewat snippet manual di ketiga file HTML; DNS tidak di-proxy sehingga injeksi otomatis tidak jalan. Halaman baru harus ikut dipasangi snippet.
- **Bendera negara di footer**: `scripts/countries.mjs` mengambil data Cloudflare Web Analytics saat deploy (tiap 6 jam, secret GitHub `CF_API_TOKEN`, izin hanya Account Analytics Read) lalu menulis `countries.json`. Sengaja tidak memakai Firebase bluecourse.
