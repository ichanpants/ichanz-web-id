import { useEffect, useState } from 'react'
import { T, WA_DISPLAY } from './i18n.js'
import { wa, WaIcon, Tag } from './ui.jsx'
import { HOLIDAY, isHoliday } from './holiday.js'
import { Lights, Snow, Bubble } from './Xmas.jsx'
import Intro, { usePageWipe } from './Intro.jsx'
import { NEWS } from './news.js'
import { KelasPage, TermsPage } from './Kelas.jsx'

const PORTFOLIO = [
  { domain: 'divianda.my.id', url: 'https://divianda.my.id', img: '/portfolio-divianda-full.webp' },
  { domain: 'englizilla.id', url: 'https://englizilla.id', img: '/portfolio-englizilla-full.webp' },
  { domain: 'bluecourse.web.id', url: 'https://bluecourse.web.id', img: '/portfolio-bluecourse-full.webp' },
  { domain: 'rahmabakery.my.id', url: 'https://rahmabakery.my.id', img: '/portfolio-rahmabakery-full.webp' },
  { domain: 'bmjtransindo.biz.id', url: 'https://bmjtransindo.biz.id', img: '/portfolio-bmjtransindo-full.webp' },
  { domain: 'Laundry Kiloan', url: 'https://laundry-kiloan.vercel.app', img: '/portfolio-laundrykiloan-full.webp' },
]

const SunIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
)

const SectionHead = ({ label, title, desc }) => (
  <div className="max-w-2xl mb-10 md:mb-14">
    <span className="font-mono text-xs font-bold tracking-widest text-accent">{'</> '}{label}</span>
    <h2 className="mt-3 text-2xl md:text-4xl font-extrabold text-head leading-tight">{title}</h2>
    {desc && <p className="mt-3 text-base md:text-lg text-muted">{desc}</p>}
  </div>
)

function FlagID() {
  return (
    <svg viewBox="0 0 24 16" width="20" height="14" className="rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="24" height="8" fill="#E70011" />
      <rect y="8" width="24" height="8" fill="#FFFFFF" />
      <rect width="24" height="16" fill="none" stroke="#000" strokeOpacity=".15" />
    </svg>
  )
}

function FlagEN() {
  return (
    <svg viewBox="0 0 60 40" width="20" height="14" className="rounded-[2px] shrink-0" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8" />
    </svg>
  )
}

function FlagFR() {
  return (
    <svg viewBox="0 0 30 20" className="w-5 h-[14px] rounded-[2px] ring-1 ring-black/15" aria-hidden="true">
      <path fill="#0055A4" d="M0 0h10v20H0z" /><path fill="#fff" d="M10 0h10v20H10z" /><path fill="#EF4135" d="M20 0h10v20H20z" />
    </svg>
  )
}

const LANGS = { id: ['ID', FlagID, 'Bahasa Indonesia', 'id-ID'], en: ['EN', FlagEN, 'English', 'en-US'], fr: ['FR', FlagFR, 'Français', 'fr-FR'] }

function LangSelect({ label, lang, setLang }) {
  const [code, Flag] = LANGS[lang]
  return (
    <label className="relative h-10 sm:h-11 inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 font-mono text-xs font-bold text-head cursor-pointer focus-within:border-tech">
      <Flag /><span className="hidden min-[400px]:inline">{code}</span><span aria-hidden="true" className="text-muted">▾</span>
      <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label={label} className="absolute inset-0 w-full opacity-0 cursor-pointer bg-card text-head">
        {Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v[2]}</option>)}
      </select>
    </label>
  )
}

function Navbar({ t, lang, setLang, dark, setDark, sub }) {
  const home = sub ? '/' : ''
  const links = [
    [t.nav.work, home + '#portofolio'],
    [t.nav.sim, home + '#simulasi'],
    [t.nav.pricing, home + '#harga'],
    [t.nav.flow, home + '#alur'],
    [t.nav.faq, home + '#faq'],
    [t.nav.kelas, '/kelas/'],
  ]
  const iconBtn =
    'h-9 w-9 inline-flex items-center justify-center rounded-lg border border-line text-head hover:bg-alt transition-colors'
  return (
    <header className="sticky top-0 z-40 bg-page/90 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        <a href={sub ? '/' : '#top'} className="flex items-center gap-2 font-extrabold text-head text-base sm:text-lg shrink-0">
          <span className="font-mono text-accent text-sm bg-alt border border-line rounded px-1.5 py-0.5">&lt;/&gt;</span>
          ichanz.web.id
        </a>
        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-head">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="hover:text-accent transition-colors">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {!sub && <LangSelect label={t.ui.lang} lang={lang} setLang={setLang} />}
          <button type="button" onClick={() => setDark(!dark)} aria-label={t.ui.theme} className={iconBtn}>
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href={wa(t.waDefault)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.ui.waLabel}
            className="h-9 inline-flex items-center gap-1.5 bg-wa hover:bg-wa-dark text-navy font-bold text-sm px-3 rounded-lg transition-colors"
          >
            <WaIcon className="w-4 h-4" /> <span className="hidden min-[430px]:inline">{t.nav.chat}</span>
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero({ t, promo }) {
  const h = promo ? { ...t.hero, h1b: promo.h1b, stats: [...t.hero.stats.slice(0, 2), promo.stat] } : t.hero
  return (
    <section id="top" className="relative overflow-hidden">
      <div className={'hero-bg absolute inset-0 pointer-events-none' + (promo ? ' hero-xmas' : '')} aria-hidden="true" />
      {promo && <><Snow /><Lights /></>}
      {promo && (
        <a href="#harga" className="relative z-10 block mx-4 sm:mx-auto sm:w-fit mt-8 rounded-2xl sm:rounded-full bg-[#B3261E] text-white text-center text-sm font-bold px-5 py-2.5 shadow-lg">
          🎄 {promo.banner} <span className="block sm:inline font-medium opacity-90">• {promo.until}</span>
        </a>
      )}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-10 pb-12 md:pt-16 md:pb-20 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold text-muted">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-wa opacity-60 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wa" />
            </span>
            {h.eyebrow}
          </p>
          <h1 className="mt-4 text-[2rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] font-extrabold text-head tracking-tight">
            {h.h1a}{' '}
            <span className="relative whitespace-nowrap">
              {h.h1b}
              <svg className="absolute left-0 -bottom-2 w-full h-3 text-wa" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 C 22 1, 38 12, 58 6 S 98 1, 118 7 S 158 12, 198 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-body leading-relaxed max-w-xl">{h.sub}</p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={wa(t.waDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-extrabold px-6 py-3.5 rounded-xl transition-colors"
            >
              <WaIcon /> {h.cta1}
            </a>
            <a
              href="#portofolio"
              className="inline-flex items-center justify-center border-2 border-head text-head font-bold px-6 py-3.5 rounded-xl hover:bg-head hover:text-page transition-colors"
            >
              {h.cta2} <span className="ml-2" aria-hidden="true">↓</span>
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl border-t border-line pt-5">
            {h.stats.map(([n, l]) => (
              <div key={l}>
                <dt className="font-mono text-lg sm:text-2xl font-bold text-head leading-none">{n}</dt>
                <dd className="mt-1.5 text-[11px] sm:text-xs text-muted leading-snug">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs font-mono font-bold text-accent">{h.trust}</p>
        </div>

        <div className={'relative max-w-md w-full mx-auto lg:max-w-none' + (promo ? ' pt-[92px]' : '')}>
          {promo && <Bubble messages={promo.bubbles} />}
          <div data-hero-card className="relative rounded-3xl bg-panel border-2 border-navy hard-shadow overflow-hidden">
            <div className="absolute inset-0 dot-grid opacity-70" aria-hidden="true" />
            <div className={'relative' + (promo ? ' mascot-bob' : '')}>
              <img
                src={promo ? '/duo-nataru.webp' : '/duo.webp'}
                alt={h.mascotAlt}
                width="1024"
                height="1024"
                className="relative w-full h-auto mix-blend-multiply"
                fetchPriority="high"
              />
            </div>
            <Tag className="absolute top-3 left-3 bg-navy text-white">{h.tag}</Tag>
          </div>

          {!promo && <div className="absolute -top-3 right-0 sm:-right-3 max-w-[58%] bg-card border border-line rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[12px] sm:text-sm text-body shadow-lg floaty rotate-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-accent mb-1">
              <WaIcon className="w-3 h-3 text-wa" /> ichanz
            </span>
            {h.bubble}
          </div>}

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href="#harga" className="rounded-2xl border-2 border-line bg-card p-3.5 sm:p-4 hover:border-navy transition-colors">
              <span className="block font-mono text-[10px] font-bold text-accent">{h.webTag}</span>
              <span className="mt-1 block font-extrabold text-head leading-snug">{h.webTitle}</span>
              <span className="mt-1 block text-xs text-muted">{promo ? promo.webFrom : h.webFrom} →</span>
            </a>
            <a href="/kelas/" className="rounded-2xl border-2 border-navy bg-card hard-shadow p-3.5 sm:p-4">
              <span className="inline-block font-mono text-[10px] font-bold bg-wa text-navy rounded px-1.5">{h.classTag}</span>
              <span className="mt-1 block font-extrabold text-head leading-snug">{h.classTitle}</span>
              <span className="mt-1 block text-xs text-muted">{h.classFrom} →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function News({ lang }) {
  if (!NEWS) return null
  const n = NEWS[lang]
  return (
    <section id="kabar" className="pt-8 pb-12 md:pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <article className="rounded-2xl border-2 border-navy bg-card hard-shadow overflow-hidden md:grid md:grid-cols-[1.1fr_1fr] md:items-stretch">
          <a href={NEWS.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block overflow-hidden bg-panel">
            <img src={NEWS.img} alt={n.alt} width="960" height="600" loading="lazy" className="game-thumb w-full h-full aspect-[8/5] object-cover" />
          </a>
          <div className="p-5 md:p-8 flex flex-col justify-center items-start">
            <p className="flex items-center gap-2">
              <Tag className="bg-navy text-white">{n.tag}</Tag>
              <span className="font-mono text-xs font-bold text-accent">{n.date}</span>
            </p>
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-head leading-tight">{n.title}</h2>
            <p className="mt-3 text-muted leading-relaxed">{n.desc}</p>
            <a href={NEWS.url} target="_blank" rel="noopener noreferrer" className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy text-white font-bold px-6 py-3.5 rounded-xl">
              🎮 {n.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

function Portfolio({ t }) {
  return (
    <section id="portofolio" className="bg-alt py-14 md:py-20 border-y border-line">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label={t.work.label} title={t.work.title} desc={t.work.desc} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p, i) => (
            <article key={p.domain} className="bg-card rounded-2xl border border-line overflow-hidden flex flex-col">
              <div className="relative h-[260px] sm:h-[280px] border-b border-line bg-alt">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.work.cta + ' ' + p.domain}
                  className="block h-full overflow-y-auto overscroll-contain [scrollbar-width:thin] cursor-pointer"
                >
                  <img src={p.img} alt={t.work.alt(p.domain)} loading="lazy" width="900" className="w-full h-auto block" />
                </a>
                <Tag className="absolute top-3 right-3 bg-wa text-navy flex items-center gap-1.5 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-navy animate-pulse" /> LIVE
                </Tag>
                <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy/85 text-white font-mono text-[10px] px-3 py-1">
                  {t.work.hint}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="font-mono text-xs font-bold text-accent uppercase tracking-wide">{t.work.items[i].label}</span>
                <h3 className="mt-1 text-lg font-extrabold text-head break-words">{p.domain}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{t.work.items[i].desc}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 border-2 border-accent text-accent font-bold text-sm py-2.5 rounded-xl hover:bg-accent hover:text-page transition-colors"
                >
                  {t.work.cta} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const Check = () => (
  <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 text-accent mt-0.5" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
  </svg>
)

const SIM_COLORS = ['#2271B1', '#15803D', '#B4402A', '#A16207', '#163A6B', '#0F766E', '#BE185D', '#C2410C', '#B91C1C', '#6D28D9', '#334155', '#7C2D12']
const SIM_FONTS = [
  { h: "'Plus Jakarta Sans', system-ui, sans-serif", b: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { h: "'Playfair Display', Georgia, serif", b: "Georgia, 'Times New Roman', serif" },
  { h: "'Poppins', system-ui, sans-serif", b: "'Poppins', system-ui, sans-serif" },
  { h: "'Space Grotesk', system-ui, sans-serif", b: "'Space Grotesk', system-ui, sans-serif" },
  { h: "'Pacifico', cursive", b: "'Poppins', system-ui, sans-serif" },
]
const SIM_ICONS = [
  'M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 1h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2M14 3v2',
  'M6 8h12l1 12H5L6 8Zm3 0a3 3 0 0 1 6 0',
  'M4 8h16v11H4V8Zm5 0V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16',
  'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z',
  'M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01',
]
const CART_PATH = 'M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01'
const SIM_FEATURES = ['gallery', 'testi', 'about', 'pricing', 'faq', 'login', 'cart', 'location', 'form', 'promo', 'social', 'floatwa', 'langsw']

const onColor = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)
  return lum > 160 ? '#111827' : '#FFFFFF'
}

const mix = (hex, to, p) => {
  const n = parseInt(hex.slice(1), 16)
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * (1 - p) + to * p))
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('')
}
const readableOn = (hex, dark) => {
  const n = parseInt(hex.slice(1), 16)
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)
  if (!dark && lum > 140) return mix(hex, 0, 0.5)
  if (dark && lum < 110) return mix(hex, 255, 0.55)
  return hex
}

const SimIcon = ({ d, className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

function SimLogo({ kind, c, tc, name, icon, round }) {
  if (kind === 3) return null
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'U'
  const shape = kind === 0 ? 'rounded-full' : round ? 'rounded-lg' : 'rounded-none'
  return (
    <span style={{ backgroundColor: c, color: tc }} className={'inline-flex h-9 w-9 shrink-0 items-center justify-center text-sm font-extrabold ' + shape}>
      {kind === 2 ? <SimIcon d={icon} className="w-5 h-5" /> : initials}
    </span>
  )
}

const SimLabel = ({ c, children }) => (
  <p style={{ color: c }} className="text-xs font-bold uppercase tracking-widest">{children}</p>
)

function Simulator({ t }) {
  const s = t.sim
  const [name, setName] = useState('')
  const [type, setType] = useState(0)
  const [color, setColor] = useState(0)
  const [custom, setCustom] = useState('#0F766E')
  const [font, setFont] = useState(0)
  const [logo, setLogo] = useState(0)
  const [layout, setLayout] = useState(0)
  const [round, setRound] = useState(true)
  const [dark, setDark] = useState(false)
  const [phone, setPhone] = useState(false)
  const [feat, setFeat] = useState({ gallery: true, testi: true, location: true, floatwa: true })

  const shown = name.trim() || s.defaultName
  const ty = s.types[type]
  const c = color === -1 ? custom : SIM_COLORS[color]
  const tc = onColor(c)
  const ct = readableOn(c, dark)
  const colorName = color === -1 ? s.customColor + ' ' + custom.toUpperCase() : s.colors[color]
  const f = SIM_FONTS[font]
  const icon = SIM_ICONS[type]
  const pv = s.pv
  const slug = shown.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'usahamu'

  const bg = dark ? '#0F172A' : '#FFFFFF'
  const fg = dark ? '#E5E7EB' : '#1F2937'
  const card = dark ? '#1E293B' : '#FFFFFF'
  const line = dark ? '#334155' : '#E5E7EB'
  const soft = dark ? '#162033' : '#F8FAFC'
  const rc = round ? 'rounded-xl' : 'rounded-none'
  const rb = round ? 'rounded-full' : 'rounded-none'
  const rs = round ? 'rounded-lg' : 'rounded-none'

  const chip = (active) =>
    'px-3 py-2 rounded-lg border text-sm font-semibold transition-colors ' +
    (active ? 'bg-accent text-page border-accent' : 'border-line text-head hover:bg-alt')
  const Group = ({ label, children }) => (
    <div>
      <span className="text-sm font-bold text-head">{label}</span>
      <div className="mt-2">{children}</div>
    </div>
  )
  const Seg = ({ items, value, onChange, fontFn }) => (
    <div className="flex flex-wrap gap-2">
      {items.map((x, i) => (
        <button key={x} type="button" onClick={() => onChange(i)} aria-pressed={value === i} style={fontFn ? { fontFamily: fontFn(i) } : undefined} className={chip(value === i)}>{x}</button>
      ))}
    </div>
  )
  const toggle = (k) => setFeat({ ...feat, [k]: !feat[k] })

  const on = SIM_FEATURES.filter((k) => feat[k])
  const message = wa(
    s.msg(shown, ty.label, {
      logo: s.logos[logo], color: colorName, font: s.fonts[font], layout: s.layouts[layout],
      shape: s.shapes[round ? 0 : 1], theme: s.themes[dark ? 1 : 0], features: on.map((k) => s.features[k]).join(', '),
    }),
  )
  const menu = [pv.menu[0], pv.menu[1], ...(feat.about ? [pv.menu[4]] : []), ...(feat.pricing ? [pv.menu[5]] : []), ...(feat.gallery ? [pv.menu[2]] : []), pv.menu[3]]

  return (
    <section id="simulasi" className="bg-page py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label={s.label} title={s.title} desc={s.desc} />
        <div className="grid gap-8 lg:grid-cols-[400px_1fr] items-start">
          <div className="order-2 lg:order-1 bg-card border border-line rounded-2xl p-5 space-y-5">
            <label className="block">
              <span className="text-sm font-bold text-head">{s.groups.name}</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={28}
                placeholder={s.namePh}
                className="mt-2 w-full h-11 px-3 rounded-lg border border-line bg-page text-head placeholder:text-muted/70 focus:outline-2 focus:outline-accent"
              />
            </label>
            <Group label={s.groups.type}><Seg items={s.types.map((x) => x.label)} value={type} onChange={setType} /></Group>
            <Group label={s.groups.logo}><Seg items={s.logos} value={logo} onChange={setLogo} /></Group>
            <Group label={s.groups.color}>
              <div className="flex flex-wrap items-center gap-2.5">
                {SIM_COLORS.map((col, i) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setColor(i)}
                    aria-label={s.colors[i]}
                    aria-pressed={color === i}
                    title={s.colors[i]}
                    style={{ backgroundColor: col }}
                    className={'h-9 w-9 rounded-full border-2 transition-transform ' + (color === i ? 'border-head scale-110 ring-2 ring-offset-2 ring-offset-card ring-accent' : 'border-transparent')}
                  />
                ))}
                <label
                  title={s.customColor}
                  style={color === -1 ? { backgroundColor: custom } : undefined}
                  className={'relative h-9 w-9 rounded-full border-2 border-dashed flex items-center justify-center cursor-pointer text-head text-lg font-bold ' + (color === -1 ? 'border-head scale-110 ring-2 ring-offset-2 ring-offset-card ring-accent' : 'border-line bg-alt')}
                >
                  <span style={color === -1 ? { color: tc } : undefined} aria-hidden="true">+</span>
                  <input
                    type="color"
                    value={custom}
                    onChange={(e) => { setCustom(e.target.value); setColor(-1) }}
                    aria-label={s.customColor}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>
              </div>
              <p className="mt-2 text-xs text-muted">{colorName}</p>
            </Group>
            <Group label={s.groups.font}><Seg items={s.fonts} value={font} onChange={setFont} fontFn={(i) => SIM_FONTS[i].h} /></Group>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <Group label={s.groups.layout}><Seg items={s.layouts} value={layout} onChange={setLayout} /></Group>
              <Group label={s.groups.shape}><Seg items={s.shapes} value={round ? 0 : 1} onChange={(i) => setRound(i === 0)} /></Group>
              <Group label={s.groups.theme}><Seg items={s.themes} value={dark ? 1 : 0} onChange={(i) => setDark(i === 1)} /></Group>
              <Group label={s.groups.device}><Seg items={s.devices} value={phone ? 1 : 0} onChange={(i) => setPhone(i === 1)} /></Group>
            </div>
            <Group label={s.groups.features}>
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
                {SIM_FEATURES.map((k) => (
                  <label
                    key={k}
                    className={'flex items-center gap-2.5 cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors ' + (feat[k] ? 'border-accent bg-alt text-head' : 'border-line text-head hover:bg-alt')}
                  >
                    <input type="checkbox" checked={!!feat[k]} onChange={() => toggle(k)} className="h-4 w-4 shrink-0 accent-[#2271B1]" />
                    <span className="leading-tight">{s.features[k]}</span>
                  </label>
                ))}
              </div>
              {(feat.login || feat.cart) && <p className="mt-2 text-xs text-muted">{s.loginNote}</p>}
            </Group>
            <a
              href={message}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-wa hover:bg-wa-dark text-navy font-bold py-3 rounded-xl transition-colors"
            >
              <WaIcon /> {s.cta}
            </a>
            <p className="text-xs text-muted">{s.note}</p>
          </div>

          <div className="order-1 lg:order-2 min-w-0 lg:sticky lg:top-20">
            <div
              style={{ maxWidth: phone ? 340 : '100%' }}
              className={'@container mx-auto min-w-0 border border-line bg-card overflow-hidden hard-shadow transition-[max-width] duration-300 ' + (phone ? 'rounded-[28px] border-4 border-head' : 'rounded-2xl')}
              aria-live="polite"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 bg-alt border-b border-line">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
                </span>
                <span className="flex-1 min-w-0 truncate rounded-md bg-page border border-line px-3 py-1 font-mono text-xs text-muted">{slug}.com</span>
              </div>

              <div className="relative">
                <div style={{ fontFamily: f.b, backgroundColor: bg, color: fg }} className="max-h-[640px] overflow-y-auto overflow-x-hidden">
                  {feat.promo && (
                    <div style={{ backgroundColor: tc, color: c }} className="px-4 py-1.5 text-center text-xs font-bold">{pv.promo}</div>
                  )}
                  <div style={{ borderColor: line }} className="flex items-center gap-2.5 px-4 py-3 border-b">
                    <SimLogo kind={logo} c={c} tc={tc} name={shown} icon={icon} round={round} />
                    <span style={{ fontFamily: f.h }} className="font-extrabold text-base truncate min-w-0">{shown}</span>
                    <nav className="hidden @lg:flex ml-auto items-center gap-4 text-sm font-semibold">
                      {menu.map((m) => <span key={m} className="opacity-80">{m}</span>)}
                    </nav>
                    <div className="ml-auto @lg:ml-0 flex items-center gap-2 shrink-0">
                      {feat.langsw && (
                        <span style={{ borderColor: line }} className={'border px-2 py-0.5 text-[11px] font-bold ' + rs}>
                          <b style={{ color: ct }}>ID</b> | EN
                        </span>
                      )}
                      {feat.cart && (
                        <span className="relative" aria-hidden="true">
                          <SimIcon d={CART_PATH} className="w-6 h-6" />
                          <span style={{ backgroundColor: c, color: tc }} className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full text-[10px] font-bold flex items-center justify-center">2</span>
                        </span>
                      )}
                      {feat.login && (
                        <span style={{ borderColor: ct, color: ct }} className={'border-2 px-3 py-1 text-xs font-bold ' + rb}>{pv.login}</span>
                      )}
                      <span className="@lg:hidden" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
                      </span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: c, color: tc }} className={'px-5 py-10 @lg:py-14 ' + (layout === 0 ? 'text-center' : 'grid @lg:grid-cols-[1.2fr_1fr] gap-6 items-center')}>
                    <div>
                      <h3 style={{ fontFamily: f.h }} className="text-3xl @lg:text-4xl font-extrabold break-words leading-tight">{shown}</h3>
                      <p className={'mt-3 text-sm @lg:text-base opacity-90 ' + (layout === 0 ? 'max-w-md mx-auto' : '')}>{ty.tag}</p>
                      <span style={{ color: c, backgroundColor: tc }} className={'mt-6 inline-block font-bold text-sm px-5 py-2.5 ' + rb}>{ty.cta}</span>
                    </div>
                    {layout === 1 && (
                      <div style={{ backgroundColor: tc + '26', borderColor: tc + '40' }} className={'hidden @lg:flex aspect-[4/3] items-center justify-center border ' + rc}>
                        <SimIcon d={icon} className="w-16 h-16 opacity-90" />
                      </div>
                    )}
                  </div>

                  <div className="p-5 @lg:p-8 space-y-8">
                    <div>
                      <SimLabel c={ct}>{pv.services}</SimLabel>
                      <div className="mt-3 grid gap-3 @lg:grid-cols-3">
                        {ty.items.map((it, i) => (
                          <div key={it} style={{ borderColor: line, backgroundColor: card }} className={'border p-4 ' + rc}>
                            <span style={{ backgroundColor: c, color: tc }} className={'inline-flex h-8 w-8 items-center justify-center text-sm font-bold ' + rs}>{i + 1}</span>
                            <p className="mt-3 font-bold text-sm break-words">{it}</p>
                            {feat.cart && (
                              <span style={{ borderColor: ct, color: ct }} className={'mt-3 inline-block border px-3 py-1 text-xs font-bold ' + rb}>{pv.add}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {feat.about && (
                      <div>
                        <SimLabel c={ct}>{pv.aboutTitle}</SimLabel>
                        <p className="mt-3 text-sm opacity-80 max-w-xl">{pv.aboutText}</p>
                        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                          {pv.stats.map(([v, l]) => (
                            <div key={l} style={{ borderColor: line, backgroundColor: soft }} className={'border py-3 ' + rc}>
                              <p style={{ color: ct, fontFamily: f.h }} className="text-lg @lg:text-2xl font-extrabold">{v}</p>
                              <p className="text-[11px] @lg:text-xs opacity-70">{l}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {feat.pricing && (
                      <div>
                        <SimLabel c={ct}>{pv.priceTitle}</SimLabel>
                        <div className="mt-3 grid gap-3 @lg:grid-cols-3">
                          {pv.plans.map(([n, p], i) => (
                            <div key={n} style={{ borderColor: i === 1 ? c : line, backgroundColor: card, borderWidth: i === 1 ? 2 : 1 }} className={'relative border p-4 text-center ' + rc}>
                              {i === 1 && (
                                <span style={{ backgroundColor: c, color: tc }} className={'absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 text-[10px] font-bold uppercase whitespace-nowrap ' + rb}>{pv.popular}</span>
                              )}
                              <p className="text-sm font-bold">{n}</p>
                              <p style={{ color: ct, fontFamily: f.h }} className="mt-1 text-xl font-extrabold">{p}</p>
                              <span style={i === 1 ? { backgroundColor: c, color: tc } : { borderColor: ct, color: ct }} className={'mt-3 inline-block px-4 py-1.5 text-xs font-bold ' + (i === 1 ? '' : 'border ') + rb}>{pv.choose}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {feat.gallery && (
                      <div>
                        <SimLabel c={ct}>{pv.gallery}</SimLabel>
                        <div className="mt-3 grid grid-cols-2 @lg:grid-cols-4 gap-2">
                          {[0, 1, 2, 3].map((n) => (
                            <div key={n} style={{ backgroundColor: c + (n % 2 ? '33' : '22'), color: ct }} className={'aspect-square flex items-center justify-center ' + rc}>
                              <SimIcon d={SIM_ICONS[(type + n) % 5]} className="w-8 h-8 opacity-70" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {feat.testi && (
                      <div>
                        <SimLabel c={ct}>{pv.testi}</SimLabel>
                        <div className="mt-3 grid gap-3 @lg:grid-cols-2">
                          {pv.quotes.map((q, n) => (
                            <figure key={q} style={{ borderColor: line, backgroundColor: soft }} className={'border p-4 ' + rc}>
                              <div style={{ color: ct }} className="text-sm tracking-widest" aria-hidden="true">★★★★★</div>
                              <blockquote className="mt-2 text-sm">“{q}”</blockquote>
                              <figcaption className="mt-2 text-xs opacity-70">{pv.people[n]}</figcaption>
                            </figure>
                          ))}
                        </div>
                      </div>
                    )}

                    {feat.faq && (
                      <div>
                        <SimLabel c={ct}>{pv.faqTitle}</SimLabel>
                        <div className="mt-3 space-y-2">
                          {pv.faqs.map(([q, ans], i) => (
                            <div key={q} style={{ borderColor: line, backgroundColor: soft }} className={'border px-4 py-3 ' + rc}>
                              <div className="flex items-center justify-between gap-3 text-sm font-bold">
                                <span>{q}</span>
                                <span style={{ color: ct }} aria-hidden="true">{i === 0 ? '–' : '+'}</span>
                              </div>
                              {i === 0 && <p className="mt-1.5 text-xs opacity-75">{ans}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {feat.login && (
                      <div style={{ borderColor: c }} className={'border-2 border-dashed p-4 flex flex-wrap items-center gap-3 ' + rc}>
                        <div className="flex-1 min-w-[160px]">
                          <p style={{ fontFamily: f.h }} className="font-extrabold text-sm">{pv.member}</p>
                          <p className="text-xs opacity-70 mt-0.5">{pv.memberDesc}</p>
                        </div>
                        <span style={{ backgroundColor: c, color: tc }} className={'text-xs font-bold px-4 py-2 ' + rb}>{pv.login}</span>
                      </div>
                    )}

                    {feat.location && (
                      <div>
                        <SimLabel c={ct}>{pv.loc}</SimLabel>
                        <div className="mt-3 grid gap-3 @lg:grid-cols-2">
                          <div style={{ backgroundColor: c + '22', color: ct }} className={'h-32 flex items-center justify-center ' + rc}>
                            <svg viewBox="0 0 24 24" className="w-9 h-9" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5Z" /></svg>
                          </div>
                          <div className="text-sm self-center">
                            <p className="font-bold">{pv.addr}</p>
                            <p className="mt-1 opacity-70">{pv.hours}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {feat.form && (
                      <div style={{ borderColor: line, backgroundColor: soft }} className={'border p-4 space-y-2 ' + rc}>
                        <p style={{ fontFamily: f.h }} className="font-extrabold text-sm">{pv.formTitle}</p>
                        <div style={{ borderColor: line, backgroundColor: card }} className={'border px-3 py-2 text-xs opacity-70 ' + rs}>{pv.fName}</div>
                        <div style={{ borderColor: line, backgroundColor: card }} className={'border px-3 py-2 pb-6 text-xs opacity-70 ' + rs}>{pv.fMsg}</div>
                        <span style={{ backgroundColor: c, color: tc }} className={'inline-block text-xs font-bold px-5 py-2 ' + rb}>{pv.fSend}</span>
                      </div>
                    )}

                    <span className={'inline-flex items-center gap-2 bg-[#25D366] text-[#163A6B] font-bold text-sm px-4 py-2.5 ' + rc}>
                      <WaIcon className="w-4 h-4" /> {s.wa}
                    </span>
                  </div>

                  <div style={{ borderColor: line }} className="border-t px-5 py-4 text-xs flex flex-wrap items-center gap-3">
                    <SimLogo kind={logo} c={c} tc={tc} name={shown} icon={icon} round={round} />
                    <span className="opacity-70 truncate min-w-0 flex-1">© 2026 {shown}. {pv.rights}</span>
                    {feat.social && (
                      <span className="flex items-center gap-2" title={pv.follow}>
                        {SOCIALS.map((x) => (
                          <span key={x.name} style={{ backgroundColor: c, color: tc }} className="h-7 w-7 rounded-full inline-flex items-center justify-center" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d={x.path} /></svg>
                          </span>
                        ))}
                      </span>
                    )}
                  </div>
                </div>
                {feat.floatwa && (
                  <span className="pointer-events-none absolute bottom-3 right-3 h-11 w-11 rounded-full bg-[#25D366] text-[#163A6B] shadow-lg inline-flex items-center justify-center" aria-hidden="true">
                    <WaIcon className="w-6 h-6" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pricing({ t, promo }) {
  const p = promo ? { ...t.pricing, note: promo.note, plans: t.pricing.plans.map((pl, i) => ({ ...pl, ...promo.plans[i] })) } : t.pricing
  return (
    <section id="harga" className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label={p.label} title={p.title} />
        {promo && <p className="-mt-6 mb-8 inline-block rounded-full bg-[#B3261E] text-white text-sm font-bold px-4 py-1.5">🎁 {promo.badge} • {promo.until}</p>}
        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {p.plans.map((pl, i) => {
            const featured = i === 0
            return (
              <div
                key={pl.name}
                className={`rounded-2xl p-6 flex flex-col border-2 ${
                  featured ? 'border-navy bg-card hard-shadow' : 'border-line bg-card'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-head">{pl.name}</h3>
                  {featured && <Tag className="bg-navy text-white">{p.popular}</Tag>}
                </div>
                {pl.was && <p className="mt-3 text-sm text-muted line-through">{pl.was}</p>}
                <p className={(pl.was ? '' : 'mt-3 ') + 'text-2xl md:text-[1.7rem] font-extrabold text-head leading-tight'}>{pl.price}</p>
                <p className="font-mono text-sm font-bold text-accent">{pl.alt}</p>
                <p className="mt-3 text-sm text-muted"><span className="font-semibold text-body">{p.forLabel}</span> {pl.for}</p>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {pl.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-body"><Check />{f}</li>
                  ))}
                </ul>
                <a
                  href={wa(pl.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-colors ${
                    featured ? 'bg-wa hover:bg-wa-dark text-navy' : 'border-2 border-head text-head hover:bg-head hover:text-page'
                  }`}
                >
                  {featured && <WaIcon className="w-4 h-4" />} {pl.cta}
                </a>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-xs sm:text-sm text-muted max-w-3xl">{p.note}</p>
      </div>
    </section>
  )
}

function KelasTeaser({ t }) {
  const k = t.kelas
  return (
    <section id="kelas" className="pb-14 md:pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-2xl border-2 border-navy bg-card hard-shadow p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
          <div className="flex-1">
            <Tag className="bg-alt text-accent">{'</> ' + k.badge}</Tag>
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-head">{k.title}</h2>
            <p className="mt-2 text-muted">{k.desc}</p>
          </div>
          <div className="md:w-[46%] flex flex-col gap-4">
            <a href="/kelas/" tabIndex={-1} aria-hidden="true" className="grid grid-cols-3 gap-2">
              {['dumpling', 'speed', 'hospital'].map((g) => (
                <img key={g} src={`/game-${g}.webp`} alt="" width="768" height="432" loading="lazy" className="game-thumb w-full aspect-square sm:aspect-video object-cover rounded-lg border border-line" />
              ))}
            </a>
            <a href="/kelas/" className="inline-flex items-center justify-center bg-navy text-white font-bold px-6 py-3.5 rounded-xl">{k.cta} →</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Workflow({ t }) {
  return (
    <section id="alur" className="bg-alt border-y border-line py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead label={t.flow.label} title={t.flow.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.flow.steps.map(([title, d], i) => (
            <li key={title} className="step-card bg-card rounded-2xl border border-line overflow-hidden">
              <div className="relative bg-panel overflow-hidden">
                <img src={`/step-${i + 1}.webp`} alt="" width="512" height="512" loading="lazy" className="w-full aspect-[4/3] sm:aspect-square object-contain" />
                <span className="absolute top-3 left-3 bg-navy text-white font-mono text-sm font-bold rounded-md px-2 py-1">0{i + 1}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-extrabold text-head">{title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FAQ({ t }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 lg:grid lg:grid-cols-[340px_1fr] lg:gap-12 lg:items-start">
        <div className="lg:sticky lg:top-24">
          <SectionHead label={t.faq.label} title={t.faq.title} />
          <img src="/faq.webp" alt="" width="640" height="640" loading="lazy" className="w-44 lg:w-full mx-auto -mt-2 mb-6 rounded-3xl bg-panel border-2 border-navy" />
        </div>
        <div className="space-y-3">
          {t.faq.items.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="border border-line rounded-xl overflow-hidden bg-card">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-head hover:bg-alt transition-colors"
                  >
                    <span>{q}</span>
                    <span className={`text-accent text-xl transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-${i}`} className="px-5 pb-5 text-sm md:text-base text-body leading-relaxed">{a}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CtaBanner({ t }) {
  return (
    <section className="relative overflow-hidden bg-navy py-14 md:py-20 border-t border-white/10">
      <div className="cta-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">{t.cta.title}</h2>
        <p className="mt-3 text-base md:text-lg text-white/85">{t.cta.sub}</p>
        <a
          href={wa(t.waDefault)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-3 bg-wa hover:bg-wa-dark text-navy font-extrabold text-base md:text-lg px-6 md:px-8 py-4 rounded-2xl shadow-lg shadow-black/20 transition-colors max-w-full"
        >
          <WaIcon className="w-6 h-6 shrink-0" /> {t.cta.btn}: {WA_DISPLAY}
        </a>
      </div>
    </section>
  )
}

const SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ichanpants',
    path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@ichanpants',
    path: 'M16.6 2h-3.2v13.1a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9a6.1 6.1 0 1 0 5.3 6V8.6a7.6 7.6 0 0 0 4.4 1.4V6.8A4.4 4.4 0 0 1 16.6 2Z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ichanpants',
    path: 'M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8A19 19 0 0 0 14.5 3.7c-2.6 0-4.3 1.600-4.3 4.500v2.500H7.400v3.300h2.800V22h3.300Z',
  },
]

function useVisitors() {
  const [n, setN] = useState(null)
  useEffect(() => {
    let alive = true
    const counted = sessionStorage.getItem('counted') || location.hostname === 'localhost'
    const url = 'https://abacus.jasoncameron.dev/' + (counted ? 'get' : 'hit') + '/ichanz.web.id/visits'
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (!counted) sessionStorage.setItem('counted', '1')
        if (alive && typeof d.value === 'number') setN(d.value)
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])
  return n
}

// Diisi saat deploy dari Cloudflare Web Analytics (scripts/countries.mjs)
function useCountries() {
  const [list, setList] = useState([])
  useEffect(() => {
    fetch('/countries.json')
      .then((r) => r.json())
      .then((d) => setList(Object.keys(d).filter((c) => /^[A-Z]{2}$/.test(c)).sort((a, b) => d[b] - d[a])))
      .catch(() => {})
  }, [])
  return list
}

function Footer({ t, lang }) {
  const visitors = useVisitors()
  const countries = useCountries()
  const names = new Intl.DisplayNames([lang], { type: 'region' })
  return (
    <footer className="bg-navy border-t border-white/10 text-white/80 text-sm">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <p>{t.footer.copy}</p>
          <p className="mt-1.5 flex flex-wrap justify-center md:justify-start gap-x-4 font-semibold">
            <a href="/kelas/" className="hover:text-white underline underline-offset-4">{t.kelas.title}</a>
            <a href="/kelas/syarat-ketentuan/" className="hover:text-white underline underline-offset-4">{t.kelas.terms}</a>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:mochtarichan@gmail.com"
            className="h-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 text-white/80 hover:text-white hover:bg-white/10 transition-colors font-semibold"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            mochtarichan@gmail.com
          </a>
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              title={s.name}
              className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/20 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
            </a>
          ))}
        </div>
      </div>
      {visitors !== null && (
        <div className="border-t border-white/10 py-3 text-center font-mono text-xs text-white/60">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-wa mr-2 align-middle" aria-hidden="true" />
          {t.footer.visitors}: <span className="text-white font-bold">{visitors.toLocaleString(LANGS[lang][3])}</span>
          {countries.length > 0 && (
            <>
              <span className="mx-2" aria-hidden="true">•</span>
              <span className="text-white font-bold">{countries.length}</span> {t.footer.countries}
              <div className="mt-2 mx-auto max-w-xl px-4 flex flex-wrap justify-center gap-1.5">
                {countries.map((cc) => (
                  <img key={cc} src={`https://flagcdn.com/w40/${cc.toLowerCase()}.png`} alt={names.of(cc)} title={names.of(cc)} width="28" height="20" loading="lazy" className="h-5 w-7 rounded-sm object-cover ring-1 ring-white/20" />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </footer>
  )
}

function FloatingWA({ t }) {
  return (
    <a
      href={wa(t.waDefault)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ui.waLabel}
      className="fixed bottom-4 right-4 z-50 w-14 h-14 rounded-full bg-wa hover:bg-wa-dark text-navy shadow-lg shadow-black/30 flex items-center justify-center transition-colors"
    >
      <WaIcon className="w-8 h-8" />
    </a>
  )
}

const initialLang = () => {
  // ?lang=fr bisa dipakai untuk membagikan link dalam bahasa tertentu
  const s = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang')
  if (s in LANGS) return s
  const nav = (navigator.language || 'id').slice(0, 2).toLowerCase()
  return nav in LANGS ? nav : 'en'
}
const initialDark = () => document.documentElement.classList.contains('dark')

// Halaman statis: /, /kelas/, /kelas/syarat-ketentuan/
const PAGE = location.pathname.includes('syarat-ketentuan') ? 'terms' : location.pathname.startsWith('/kelas') ? 'kelas' : 'home'

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [dark, setDark] = useState(initialDark)
  const sub = PAGE !== 'home'
  usePageWipe()
  const t = T[sub ? 'id' : lang]
  const promo = !sub && isHoliday() ? HOLIDAY[lang] : null

  useEffect(() => {
    if (sub) return
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.desc)
    localStorage.setItem('lang', lang)
  }, [lang, t, sub])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="overflow-x-hidden">
      {PAGE !== 'terms' && <Intro kind={PAGE} img={promo ? '/duo-nataru.webp' : '/duo.webp'} skip={t.ui.skip} />}
      <Navbar t={t} lang={lang} setLang={setLang} dark={dark} setDark={setDark} sub={sub} />
      <main>
        {PAGE === 'kelas' && <KelasPage />}
        {PAGE === 'terms' && <TermsPage />}
        {PAGE === 'home' && (
          <>
            <Hero t={t} promo={promo} />
            <News lang={lang} />
            <Portfolio t={t} />
            <Simulator t={t} />
            <Pricing t={t} promo={promo} />
            <KelasTeaser t={t} />
            <Workflow t={t} />
            <FAQ t={t} />
            <CtaBanner t={t} />
          </>
        )}
      </main>
      <Footer t={t} lang={sub ? 'id' : lang} />
      <FloatingWA t={t} />
    </div>
  )
}
