import { useState } from 'react'
import { wa, WaIcon, Tag } from './ui.jsx'
import { isHoliday } from './holiday.js'
import { Lights, Snow } from './Xmas.jsx'

const PAKET = [
  {
    name: 'Starter · Alat Gratis', badge: 'TANPA CLAUDE PRO', price: 'Rp 75.000', unit: '/sesi (Grup / Privat)',
    points: ['Alat AI 100% gratis', 'Pakai Roblox Assistant', '1 game mini jadi'],
    msg: 'Halo ichanz.web.id, saya tertarik Kelas Vibe Coding paket Starter (tanpa Claude Pro, mulai Rp 75.000/sesi). Boleh tanya jadwalnya?',
  },
  {
    name: 'Pro Intensif', badge: 'PAKAI CLAUDE PRO', pro: true, price: 'Rp 250.000', unit: '/sesi (Privat 1-on-1)',
    points: ['Claude Code + MCP', 'Fokus arsitektur game', 'Game lebih lengkap', 'Khusus 18+, akun Claude Pro milik sendiri (di luar biaya kelas)'],
    msg: 'Halo ichanz.web.id, saya (18+) tertarik Kelas Vibe Coding paket Pro Intensif (mulai Rp 250.000/sesi, privat). Boleh tanya jadwalnya?',
  },
]
const WORKSHOP_MSG = 'Halo ichanz.web.id, saya mau tanya Workshop Vibe Coding Roblox untuk SMA/SMK/sekolah (mulai Rp 500.000, negotiable).'

const USIA = [
  ['< 13 tahun', 'Daftar lewat orang tua/wali. Praktik mandiri memakai Roblox Assistant (gratis di Roblox Studio). Tidak memakai akun AI eksternal.'],
  ['13–17 tahun', 'Daftar lewat orang tua/wali atau pihak sekolah. Praktik memakai Roblox Assistant, opsional Codex atau GitHub Copilot Free dengan izin orang tua/wali.'],
  ['18+ tahun', 'Boleh memakai Claude / Claude Code + MCP dengan langganan akun pribadi masing-masing.'],
]

const TERMS_URL = '/kelas/syarat-ketentuan/'

function PaketCard({ p }) {
  return (
    <article className={'bg-card rounded-2xl border-2 overflow-hidden flex flex-col ' + (p.pro ? 'border-navy hard-shadow' : 'border-line')}>
      {p.pro && <div className="h-2 bg-navy" />}
      <div className="p-6 flex flex-col flex-1">
        <Tag className={'self-start ' + (p.pro ? 'bg-wa text-navy' : 'bg-alt text-accent')}>{p.badge}</Tag>
        <h3 className="mt-3 text-xl font-extrabold text-head">{p.name}</h3>
        <p className="mt-3 text-sm text-muted">Mulai</p>
        <p className="text-3xl font-extrabold text-head">{p.price}</p>
        <p className="font-mono text-xs font-bold text-accent">{p.unit}</p>
        <ul className="mt-5 space-y-2 flex-1 text-sm text-body">
          {p.points.map((x) => (
            <li key={x} className="flex gap-2"><span className="text-accent font-bold" aria-hidden="true">✓</span>{x}</li>
          ))}
        </ul>
        <a href={wa(p.msg)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold py-3 rounded-xl transition-colors">
          <WaIcon className="w-4 h-4" /> Tanya Paket Ini
        </a>
      </div>
    </article>
  )
}

function Daftar() {
  const [agree, setAgree] = useState(false)
  const [paket, setPaket] = useState('Starter')
  const href = wa(`Halo ichanz.web.id, saya mau daftar Kelas Vibe Coding Roblox paket ${paket}. Saya sudah membaca dan menyetujui Syarat & Ketentuan kelas.`)
  return (
    <section id="daftar" className="bg-alt border-t border-line py-14 md:py-20">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold text-head">Siap daftar?</h2>
        <label className="mt-5 block text-sm font-bold text-head">
          Paket
          <select value={paket} onChange={(e) => setPaket(e.target.value)} className="mt-2 w-full h-11 px-3 rounded-lg border border-line bg-card text-head font-medium">
            <option value="Starter">Starter · Alat Gratis</option>
            <option value="Pro Intensif (18+)">Pro Intensif (18+)</option>
            <option value="Workshop SMA/SMK/Sekolah">Workshop SMA / SMK / Sekolah</option>
          </select>
        </label>
        <label className="mt-4 flex gap-3 items-start text-sm text-body cursor-pointer">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#2271B1]" />
          <span>
            Saya (atau orang tua/wali untuk peserta &lt;18 tahun) telah membaca dan menyetujui{' '}
            <a href={TERMS_URL} target="_blank" rel="noopener" className="text-accent font-bold underline">Syarat &amp; Ketentuan Kelas Vibe Coding ichanz.web.id</a>.
          </span>
        </label>
        {agree ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-extrabold py-3.5 rounded-xl">
            <WaIcon /> Daftar via WhatsApp
          </a>
        ) : (
          <button type="button" disabled className="mt-5 w-full flex items-center justify-center gap-2 bg-line text-muted font-extrabold py-3.5 rounded-xl cursor-not-allowed">
            <WaIcon /> Centang persetujuan dulu
          </button>
        )}
      </div>
    </section>
  )
}

function Banner() {
  const xmas = isHoliday()
  return (
    <section className="relative overflow-hidden bg-[#0B1B33] text-white">
      {xmas && <Lights />}
      <div className="relative lg:min-h-[600px] flex flex-col lg:justify-center">
        <img
          src={xmas ? '/banner-nataru.webp' : '/duo.webp'}
          alt="Ichan Mini Dev dan avatar Roblox versinya"
          width="1344"
          height="756"
          fetchPriority="high"
          className={xmas
            ? 'w-full aspect-[4/3] sm:aspect-video object-cover object-right lg:absolute lg:inset-0 lg:h-full lg:aspect-auto'
            : 'w-full max-w-md mx-auto mt-8 rounded-3xl lg:absolute lg:mt-0 lg:right-[8%] lg:top-1/2 lg:-translate-y-1/2'}
        />
        {xmas && <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0B1B33] via-[#0B1B33]/75 via-40% to-transparent to-65%" aria-hidden="true" />}
        {xmas && <Snow />}
        <div className="relative w-full max-w-6xl mx-auto px-4 py-8 lg:py-14">
          <div className="lg:max-w-lg">
            <Tag className="bg-navy text-white border border-white/30">{'</> KELAS VIBE CODING'}</Tag>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">Bikin Game Roblox Pakai AI</h1>
            <p className="mt-4 text-lg text-white/85">Dari Nol Sampai Jadi • Harga Negotiable</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a href={wa('Halo ichanz.web.id, saya mau tanya Kelas Vibe Coding Game Roblox.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-extrabold px-6 py-3.5 rounded-xl">
                <WaIcon /> Tanya via WhatsApp
              </a>
              <a href="#paket" className="inline-flex items-center justify-center border-2 border-white font-bold px-6 py-3.5 rounded-xl hover:bg-white hover:text-navy">Lihat Paket ↓</a>
            </div>
            {xmas && (
              <a href="/#harga" className="mt-6 inline-block rounded-2xl bg-[#B3261E] px-4 py-2.5 text-sm font-bold shadow-lg">
                🎄 Promo Nataru: jasa website mulai Rp 399 ribu, sampai 10 Januari →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const GAMES = [
  {
    name: 'Dumpling Run and Punch', url: 'https://www.roblox.com/games/77837052467399', img: '/game-dumpling.webp', fit: 'object-cover',
    desc: 'Pukul biar makin kuat, lari biar makin cepat, kumpulkan dumpling lucu, lalu kabur dari monsternya.',
    points: ['7 stage untuk dijelajahi', '42 dumpling untuk dikoleksi', 'Upgrade alat latihan dan bangun peternakan dumpling'],
  },
  {
    name: '+1 Speed Gaming Laptop Escape', url: 'https://www.roblox.com/games/87256806510849', img: '/game-speed.webp', fit: 'object-cover',
    desc: 'Kabur dari laptop gaming raksasa! Setiap tombol yang diinjak menambah +1 Speed.',
    points: ['Lewati stage F1 sampai F12', 'Mantul di SPACEBAR, simpan progres dengan CTRL+C', 'Latihan, kumpulkan Wins, lalu rebirth'],
  },
  {
    name: 'Hungry Hospital: Night Shift', url: 'https://www.roblox.com/games/101574193477642', img: '/game-hospital.webp', fit: 'object-cover',
    desc: 'Jaga shift malam di rumah sakit yang hidup dan lapar. Cek KTP pasien, pantau CCTV, lalu segel hantu yang menyamar.',
    points: ['6 hantu dengan cara berburu berbeda', '5 pekerjaan, dari dokter sampai satpam', 'Main sendiri atau bareng teman'],
    warn: 'Game horor: ada jumpscare, suara keras, dan lampu berkedip.',
  },
]

function Contoh() {
  return (
    <section className="pb-14 md:pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold text-head">Contoh Game Buatan Mentor</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {GAMES.map((g) => (
            <article key={g.url} className="bg-card border-2 border-navy hard-shadow rounded-2xl overflow-hidden flex flex-col">
              <a href={g.url} target="_blank" rel="noopener noreferrer" aria-label={'Buka ' + g.name + ' di Roblox'} className="block bg-navy">
                <img src={g.img} alt={'Sampul game ' + g.name} loading="lazy" className={'w-full aspect-video ' + g.fit} />
              </a>
              <div className="p-6 flex flex-col flex-1">
                <Tag className="self-start bg-wa text-navy">BISA DIMAINKAN</Tag>
                <h3 className="mt-3 text-xl font-extrabold text-head">{g.name}</h3>
                <p className="mt-2 text-sm text-body">{g.desc}</p>
                <ul className="mt-3 space-y-1 text-sm text-muted flex-1">
                  {g.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
                {g.warn && <p className="mt-3 text-xs font-semibold text-body">⚠️ {g.warn}</p>}
                <a href={g.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center bg-navy text-white font-bold px-6 py-3 rounded-xl">Mainkan di Roblox →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function KelasPage() {
  return (
    <>
      <Banner />

      <section id="paket" className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-extrabold text-head">Pilih Paket Kelas</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PAKET.map((p) => <PaketCard key={p.name} p={p} />)}
            <article className="md:col-span-2 bg-card rounded-2xl border-2 border-line p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-extrabold text-head">Workshop SMA / SMK / Sekolah</h3>
                <p className="mt-1 text-sm text-muted">Guru tamu &amp; praktik bareng • 3–4 jam • Jadwal didiskusikan bareng</p>
                <p className="mt-2 text-2xl font-extrabold text-head"><span className="text-sm font-semibold text-muted">Mulai </span>Rp 500.000 <span className="text-sm font-semibold text-muted">(negotiable)</span></p>
              </div>
              <a href={wa(WORKSHOP_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold px-6 py-3 rounded-xl">
                <WaIcon className="w-4 h-4" /> Undang ke Sekolah
              </a>
            </article>
          </div>
          <p className="mt-4 text-sm text-muted">*Biaya negotiable • Wajib laptop/PC</p>
        </div>
      </section>

      <Contoh />

      <section className="bg-alt border-y border-line py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-head">Alat AI Sesuai Usia</h2>
          <p className="mt-2 text-muted">Panduan singkat untuk orang tua dan guru.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {USIA.map(([u, d]) => (
              <div key={u} className="bg-card border border-line rounded-2xl p-5">
                <p className="font-mono text-lg font-bold text-accent">{u}</p>
                <p className="mt-2 text-sm text-body leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-body">Selama kelas, mentor bisa menampilkan <strong>live demo</strong> alur kerja AI dari layar mentor sendiri, jadi semua peserta tetap bisa melihat caranya.</p>
        </div>
      </section>

      <Daftar />
    </>
  )
}

const TERMS = [
  ['1. Ketentuan Usia & Pendaftaran (Persetujuan Orang Tua/Wali)', [
    'Peserta di bawah usia 18 tahun wajib didaftarkan dan disetujui oleh orang tua, wali sah, atau pihak sekolah (sesuai semangat perlindungan anak di ruang digital / PP No. 17 Tahun 2025).',
    'Mentor tidak membuatkan akun pihak ketiga atas nama anak.',
  ]],
  ['2. Batas Usia & Akun Alat AI (Bring Your Own Account)', [
    'Setiap platform AI punya aturan usia dan biaya masing-masing.',
    'Claude / Claude Code (Anthropic): minimal 18 tahun, tidak tersedia akun remaja maupun pengecualian izin orang tua. Paket Pro Intensif mewajibkan peserta 18+ dan menggunakan akun Claude Pro milik pribadi (biaya langganan di luar biaya kelas).',
    'OpenAI (ChatGPT/Codex) dan GitHub Copilot: minimal 13 tahun. Peserta usia 13–17 tahun wajib dengan izin dan pengawasan orang tua/wali.',
    'Roblox Assistant: tersedia gratis di dalam Roblox Studio dan mengikuti aturan serta pengaturan kontrol orang tua pada akun Roblox peserta.',
    'Mentor berhak mengarahkan peserta ke alat yang sesuai usia tanpa dianggap mengurangi komitmen layanan.',
  ]],
  ['3. Perangkat & Keamanan Kolaborasi Roblox Studio', [
    'Peserta wajib menyiapkan laptop atau PC (Windows/Mac) yang mampu menjalankan Roblox Studio. Kelas tidak bisa diikuti hanya dengan HP/tablet.',
    'Praktik dilakukan pada file proyek lokal masing-masing (.rbxl) dengan fitur berbagi layar.',
    'Kolaborasi Team Create atau pengujian game berstatus Private mengikuti aturan verifikasi usia (age check) dan izin orang tua dari Roblox.',
    'Mentor tidak pernah meminta kata sandi akun Roblox, email, maupun akun AI peserta.',
  ]],
  ['4. Ruang Lingkup Materi & Hasil Akhir', [
    'Target kelas adalah membangun 1 game mini yang bisa dimainkan (misalnya obby, clicker, atau simulator sederhana) untuk tujuan edukasi.',
    'Kelas tidak menjanjikan penghasilan, monetisasi Robux, jumlah pemain, maupun hasil di luar cakupan paket yang disepakati.',
  ]],
  ['5. Biaya, Negosiasi & Penjadwalan Ulang', [
    'Tarif yang tercantum adalah harga mulai dan bisa dinegosiasikan lewat WhatsApp sebelum pembayaran.',
    'Jadwal ulang sesi dikonfirmasi minimal 1x24 jam sebelumnya.',
    'Sesi yang dibatalkan mendadak tanpa konfirmasi mengikuti kesepakatan awal.',
  ]],
  ['6. Dokumentasi & Privasi', [
    'Rekaman layar, foto kegiatan, atau testimoni peserta hanya dipublikasikan sebagai portofolio ichanz.web.id jika ada izin tertulis (via WhatsApp) dari peserta dewasa, orang tua/wali, atau pihak sekolah.',
    'Data kontak hanya digunakan untuk keperluan koordinasi kelas.',
  ]],
  ['7. Perubahan Ketentuan', [
    'Syarat & Ketentuan dapat diperbarui sewaktu-waktu menyesuaikan kebijakan platform pihak ketiga (Roblox, Anthropic, OpenAI, GitHub) dan regulasi yang berlaku di Indonesia.',
  ]],
]

export function TermsPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4">
        <a href="/kelas/" className="text-sm font-bold text-accent">← Kembali ke Kelas</a>
        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-head leading-tight">Syarat &amp; Ketentuan Kelas Vibe Coding</h1>
        <p className="mt-2 font-mono text-xs text-muted">Terakhir diperbarui: Desember 2026</p>
        {TERMS.map(([title, points]) => (
          <div key={title} className="mt-8">
            <h2 className="text-lg md:text-xl font-extrabold text-head">{title}</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-body leading-relaxed">
              {points.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
        <a href="/kelas/#daftar" className="mt-10 inline-block bg-navy text-white font-bold px-6 py-3 rounded-xl">Lanjut Daftar</a>
      </div>
    </section>
  )
}
