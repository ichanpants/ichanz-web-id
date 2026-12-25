import { useState } from 'react'
import { wa, WaIcon, Tag } from './ui.jsx'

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
const WORKSHOP_MSG = 'Halo ichanz.web.id, saya mau tanya Workshop Vibe Coding Roblox untuk SMK/sekolah (mulai Rp 750.000).'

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
            <option value="Workshop SMK/Sekolah">Workshop SMK / Sekolah</option>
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

export function KelasPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <Tag className="bg-navy text-white">{'</> KELAS VIBE CODING'}</Tag>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-head leading-tight">Bikin Game Roblox Pakai AI</h1>
            <p className="mt-4 text-lg text-body">Dari Nol Sampai Jadi • Harga Negotiable</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a href="#paket" className="inline-flex items-center justify-center border-2 border-head text-head font-bold px-6 py-3.5 rounded-xl hover:bg-head hover:text-page">Lihat Paket ↓</a>
              <a href={wa('Halo ichanz.web.id, saya mau tanya Kelas Vibe Coding Game Roblox.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-extrabold px-6 py-3.5 rounded-xl">
                <WaIcon /> Tanya via WhatsApp
              </a>
            </div>
          </div>
          <img src="/mascot.jpg" alt="Maskot Ichan Mini Dev siap mengajar" width="400" height="400" className="w-full max-w-[280px] md:max-w-none mx-auto rounded-3xl border-2 border-navy" />
        </div>
      </section>

      <section id="paket" className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-extrabold text-head">Pilih Paket Kelas</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PAKET.map((p) => <PaketCard key={p.name} p={p} />)}
            <article className="md:col-span-2 bg-card rounded-2xl border-2 border-line p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-extrabold text-head">Workshop SMK / Sekolah</h3>
                <p className="mt-1 text-sm text-muted">Guru tamu &amp; praktik bareng • 3–4 jam</p>
                <p className="mt-2 text-2xl font-extrabold text-head"><span className="text-sm font-semibold text-muted">Mulai </span>Rp 750.000</p>
              </div>
              <a href={wa(WORKSHOP_MSG)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold px-6 py-3 rounded-xl">
                <WaIcon className="w-4 h-4" /> Undang ke Sekolah
              </a>
            </article>
          </div>
          <p className="mt-4 text-sm text-muted">*Biaya negotiable • Wajib laptop/PC</p>
        </div>
      </section>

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
