import { useState } from 'react'

const WA_NUMBER = '6281252777143'
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
const WA_DEFAULT = wa('Halo ichanz.web.id, saya mau konsultasi pembuatan website')

const WaIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
)

const Badge = ({ children, className = '' }) => (
  <span className={`inline-block font-mono text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full ${className}`}>
    {children}
  </span>
)

const SectionHead = ({ label, title, desc }) => (
  <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
    <Badge className="bg-tech/10 text-tech mb-4">{label}</Badge>
    <h2 className="text-2xl md:text-4xl text-navy leading-tight font-extrabold">{title}</h2>
    {desc && <p className="mt-3 text-base md:text-lg text-ink/80">{desc}</p>}
  </div>
)

function Navbar() {
  const links = [
    ['Portofolio', '#portofolio'],
    ['Harga', '#harga'],
    ['Alur Kerja', '#alur'],
    ['FAQ', '#faq'],
  ]
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-navy/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-navy text-lg">
          <span className="font-mono text-tech text-sm bg-ice rounded px-1.5 py-0.5">&lt;/&gt;</span>
          ichanz.web.id
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-navy">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="hover:text-tech transition-colors">{t}</a>
          ))}
        </nav>
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold text-sm px-4 py-2 rounded-full transition-colors"
        >
          <WaIcon className="w-4 h-4" /> Chat WA
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="">
          <Badge className="bg-navy text-white">JASA PEMBUATAN WEBSITE</Badge>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy leading-[1.15]">
            Website Rapi &amp; Siap Online, Mulai Rp&nbsp;500&nbsp;Ribu.
          </h1>
          <p className="mt-4 text-base md:text-lg text-ink/85 leading-relaxed">
            Solusi website responsif dan cepat untuk UMKM, bisnis lokal, dan personal brand. Konsultasi santai langsung dengan developernya.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold px-6 py-3.5 rounded-xl shadow-md shadow-wa/30 transition-colors"
            >
              <WaIcon /> Konsultasi Gratis via WA
            </a>
            <a
              href="#portofolio"
              className="inline-flex items-center justify-center border-2 border-navy text-navy font-bold px-6 py-3.5 rounded-xl hover:bg-navy hover:text-white transition-colors"
            >
              Lihat Portofolio
            </a>
          </div>
          <p className="mt-6 text-sm font-semibold text-tech">
            Proses Cepat • Desain Responsif • Siap Online
          </p>
        </div>
        <div className="relative">
          <div className="bg-ice rounded-3xl border border-tech/15 overflow-hidden max-w-sm mx-auto md:max-w-none">
            <img
              src="/mascot.jpg"
              alt="Maskot Ichan Mini Dev membawa laptop ichanz.web.id dan es kopi"
              width="600"
              height="600"
              className="w-full h-auto mix-blend-multiply"
              fetchPriority="high"
            />
          </div>
          <Badge className="absolute top-3 left-3 bg-white text-tech border border-tech/20 shadow-sm">MOBILE READY</Badge>
        </div>
      </div>
    </section>
  )
}

const PORTFOLIO = [
  {
    domain: 'divianda.my.id',
    label: 'Studio Interaktif',
    desc: 'Studio desain kebaya interaktif — 1 foto kain jadi preview desain & variasi model.',
    url: 'https://divianda.my.id',
    img: '/portfolio-divianda.webp',
  },
  {
    domain: 'englizilla.id',
    label: 'Web App Edukasi',
    desc: 'Aplikasi belajar bahasa Inggris lengkap dengan fitur placement test online.',
    url: 'https://englizilla.id',
    img: '/portfolio-englizilla.webp',
  },
  {
    domain: 'bluecourse.vercel.app',
    label: 'Platform Simulasi',
    desc: 'Platform simulasi tes bahasa Inggris untuk latihan Listening, Structure, dan Reading.',
    url: 'https://bluecourse.vercel.app',
    img: '/portfolio-bluecourse.webp',
  },
]

function Portfolio() {
  return (
    <section id="portofolio" className="bg-ice py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead
          label="PORTOFOLIO"
          title="Portofolio Website Nyata (Sudah Online)"
          desc="Bukan sekadar contoh desain. Semua website di bawah ini sudah aktif dan bisa langsung kamu cek."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {PORTFOLIO.map((p) => (
            <article key={p.domain} className="bg-white rounded-2xl border border-navy/10 overflow-hidden flex flex-col shadow-sm">
              <div className="relative bg-navy/5 aspect-[16/10] overflow-hidden">
                <img
                  src={p.img}
                  alt={`Tampilan website ${p.domain}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                <Badge className="absolute top-3 right-3 bg-wa text-navy flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy animate-pulse" /> LIVE
                </Badge>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="font-mono text-xs font-bold text-tech uppercase tracking-wide">{p.label}</span>
                <h3 className="mt-1 text-lg font-extrabold text-navy break-words">{p.domain}</h3>
                <p className="mt-2 text-sm text-ink/80 leading-relaxed flex-1">{p.desc}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 border-2 border-tech text-tech font-bold text-sm py-2.5 rounded-xl hover:bg-tech hover:text-white transition-colors"
                >
                  Cek Web <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Starter',
    price: 'Mulai Rp 500.000',
    for: 'UMKM, profil usaha, personal brand.',
    features: ['Landing page 1 halaman', 'Desain responsif HP/laptop', 'Tombol arah ke WhatsApp', 'Revisi ringan'],
    cta: 'Pilih Starter',
    msg: 'Halo ichanz.web.id, saya tertarik paket Starter (mulai Rp 500.000). Boleh konsultasi?',
    featured: true,
  },
  {
    name: 'Bisnis',
    price: 'Custom',
    for: 'Bisnis yang butuh katalog atau banyak halaman.',
    features: ['Multi-halaman', 'Katalog produk/layanan rapi', 'Optimasi dasar tampilan pencarian', 'Dukungan domain .id / .com'],
    cta: 'Tanya Harga',
    msg: 'Halo ichanz.web.id, saya mau tanya harga paket Bisnis.',
  },
  {
    name: 'Web App',
    price: 'Custom',
    for: 'Sistem interaktif, kuis, simulasi, atau fitur khusus.',
    features: ['Logika interaktif', 'Alur pengguna khusus', 'Integrasi API/database bila diperlukan'],
    cta: 'Diskusikan Ide',
    msg: 'Halo ichanz.web.id, saya punya ide web app dan mau diskusi.',
  },
]

const Check = () => (
  <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 text-tech mt-0.5" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
  </svg>
)

function Pricing() {
  return (
    <section id="harga" className="bg-white py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label="HARGA" title="Harga Bersahabat, Sesuai Kebutuhan" />
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-6 flex flex-col border-2 ${p.featured ? 'border-tech bg-ice' : 'border-navy/10 bg-white'}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-navy">{p.name}</h3>
                {p.featured && <Badge className="bg-tech text-white">POPULER</Badge>}
              </div>
              <p className="mt-3 text-2xl font-extrabold text-navy">{p.price}</p>
              <p className="mt-2 text-sm text-ink/80"><span className="font-semibold">Cocok untuk:</span> {p.for}</p>
              <ul className="mt-5 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-ink"><Check />{f}</li>
                ))}
              </ul>
              <a
                href={wa(p.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-colors ${
                  p.featured ? 'bg-wa hover:bg-wa-dark text-navy' : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
                }`}
              >
                {p.featured && <WaIcon className="w-4 h-4" />} {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  ['01', 'Chat Kebutuhan', 'Ceritakan usaha atau ide websitemu lewat WhatsApp.'],
  ['02', 'Preview Demo', 'Kami buatkan link preview sementara agar bisa langsung dicek di HP.'],
  ['03', 'Revisi Cepat', 'Rapikan teks, warna, atau foto sampai benar-benar pas.'],
  ['04', 'Online & Siap Sebar', 'Domain aktif dan link siap dipasang di bio IG, TikTok, serta Google Maps.'],
]

function Workflow() {
  return (
    <section id="alur" className="bg-ice py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label="ALUR KERJA" title="Alur Kerja yang Simpel" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([n, t, d]) => (
            <div key={n} className="bg-white rounded-2xl p-6 border border-navy/10">
              <span className="font-mono text-sm font-bold text-white bg-navy rounded-lg px-2.5 py-1">{n}</span>
              <h3 className="mt-4 text-lg font-extrabold text-navy">{t}</h3>
              <p className="mt-2 text-sm text-ink/80 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  ['Berapa lama proses pembuatannya?', 'Landing page Starter biasanya selesai dalam 2–4 hari kerja tergantung kelengkapan materi (teks & foto).'],
  ['Apakah bisa revisi kalau ada yang kurang pas?', 'Bisa. Setiap proyek mendapat sesi revisi ringan sebelum website resmi dipublikasikan ke domain utama.'],
  ['Apakah harga sudah termasuk domain dan hosting?', 'Biaya pembuatan terpisah dari perpanjangan domain tahunan (jika belum punya domain). Kami bantu pilihkan opsi yang paling hemat dan langsung dibantu setting sampai aktif.'],
  ['Bagaimana sistem pembayarannya?', 'DP di awal untuk mulai pengerjaan, pelunasan setelah link preview sudah sesuai dan siap dihubungkan ke domain.'],
]

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-white py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        <SectionHead label="FAQ" title="Pertanyaan yang Sering Muncul" />
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="border border-navy/15 rounded-xl overflow-hidden">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-navy bg-white hover:bg-ice transition-colors"
                  >
                    <span>{q}</span>
                    <span className={`text-tech text-xl transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-${i}`} className="px-5 pb-5 text-sm md:text-base text-ink/85 leading-relaxed">
                    {a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CtaBanner() {
  return (
    <section className="bg-navy py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">Tertarik? Yuk Ngobrol Dulu, Gratis!</h2>
        <p className="mt-3 text-base md:text-lg text-white/85">
          Punya ide website atau butuh saran paket yang pas? Langsung chat sekarang.
        </p>
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-3 bg-wa hover:bg-wa-dark text-navy font-extrabold text-base md:text-lg px-6 md:px-8 py-4 rounded-2xl shadow-lg shadow-black/20 transition-colors max-w-full"
        >
          <WaIcon className="w-6 h-6 shrink-0" /> WhatsApp: 081-252-777-143
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 text-white/80 text-sm">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <p>© 2026 ichanz.web.id — Konsultasi Gratis • Responsif • Siap Online</p>
        <div className="flex items-center gap-4 font-semibold">
          <a href="https://www.instagram.com/ichanz.web.id" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Instagram @ichanz.web.id
          </a>
          <a href="https://www.tiktok.com/@ichanz.web.id" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            TikTok @ichanz.web.id
          </a>
        </div>
      </div>
    </footer>
  )
}

function FloatingWA() {
  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp ichanz.web.id"
      className="fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full bg-wa hover:bg-wa-dark text-white shadow-lg shadow-black/25 flex items-center justify-center transition-colors"
    >
      <WaIcon className="w-8 h-8" />
    </a>
  )
}

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Pricing />
        <Workflow />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  )
}
