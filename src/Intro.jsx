import { useEffect, useRef, useState } from 'react'

// Animasi pembuka, tampil setiap halaman dibuka (beranda & kelas). Bisa dilewati dengan klik/tombol/scroll.
// Kelas `booting` dipasang skrip inline di HTML supaya layar tidak berkedip putih sebelum React siap.
const root = document.documentElement
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = { duration: 650, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'forwards' }

const Letters = ({ text, from = 0, step = 70 }) => (
  <span className="intro-letters">
    {[...text].map((c, i) => (
      <span key={i} style={{ '--at': `${from + i * step}ms`, '--y': `${Math.abs(i - (text.length - 1) / 2) * 0.05}em`, '--r': `${(i - (text.length - 1) / 2) * 2.4}deg` }}>{c}</span>
    ))}
  </span>
)

// [berkas, posisi x%, posisi y%, arah datang]
const PROPS = [
  ['laptop', 12, 24, '-60vw', '-20vh'], ['chat', 50, 9, '0', '-50vh'], ['rocket', 87, 22, '50vw', '40vh'],
  ['browser', 9, 52, '-50vw', '10vh'], ['brush', 91, 52, '50vw', '-10vh'],
  ['coffee', 14, 80, '-40vw', '40vh'], ['gamepad', 72, 90, '10vw', '50vh'], ['cube', 86, 80, '40vw', '40vh'],
]

const HomeScene = ({ img }) => (
  <>
    {PROPS.map(([f, x, y, dx, dy], i) => (
      <img key={f} className="intro-prop" src={`/prop-${f}.webp`} alt="" style={{ left: x + '%', top: y + '%', '--dx': dx, '--dy': dy, '--at': `${650 + i * 80}ms` }} />
    ))}
    <div className="intro-card"><img src={img} alt="" width="1024" height="1024" /></div>
    <div className="intro-title">
      <Letters text="ICHANZ" from={150} />
      <span className="intro-ribbon">.web.id</span>
    </div>
  </>
)

const KelasScene = () => (
  <>
    <div className="intro-title">
      <Letters text="KELAS" from={100} />
      <Letters text="ROBLOX" from={350} />
    </div>
    <div className="intro-run">
      <img className="intro-hero" src="/roblox-jump.webp" alt="" />
      {[0, 1, 2, 3].map((i) => <i key={i} className="intro-block" style={{ '--i': i }} />)}
    </div>
  </>
)

export default function Intro({ kind, img, skip }) {
  const [on, setOn] = useState(() => root.classList.contains('booting'))
  const box = useRef(null)

  useEffect(() => {
    if (!on) return
    root.classList.remove('booting')
    const el = box.current
    let ended = false
    const done = () => setOn(false)
    const close = () => {
      if (ended) return
      ended = true
      off()
      el.classList.add('intro-out')
      el.animate([{ backgroundColor: '#163A6B' }, { backgroundColor: 'rgb(22 58 107 / 0)' }], EASE)
      if (kind === 'home') {
        // Judul meluncur ke logo navbar, kartu maskot ke gambar hero
        const fly = (a, b, fade) => {
          if (!a || !b) return
          const s = a.getBoundingClientRect(), d = b.getBoundingClientRect()
          a.getAnimations().forEach((x) => x.cancel())
          a.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: `translate(${d.left - s.left}px, ${d.top - s.top}px) scale(${d.width / s.width})`, opacity: fade }], EASE)
        }
        fly(el.querySelector('.intro-title'), document.querySelector('header a'), 0)
        fly(el.querySelector('.intro-card'), document.querySelector('[data-hero-card]'), 0)
      }
      setTimeout(done, EASE.duration + 20)
    }
    const evs = ['pointerdown', 'keydown', 'wheel', 'touchmove']
    const off = () => { clearTimeout(id); evs.forEach((t) => removeEventListener(t, close)) }
    evs.forEach((t) => addEventListener(t, close, { passive: true }))

    // Mulai setelah gambar siap (maksimal 1,2 detik) supaya gerakannya tidak patah
    let id = setTimeout(start, 1200)
    let started = false
    function start() {
      if (started || ended) return
      started = true
      clearTimeout(id)
      el.classList.remove('is-waiting')
      id = setTimeout(close, 2300)
    }
    Promise.all([...el.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))).then(start)
    return off
  }, [on, kind])

  if (!on) return null
  return (
    <div ref={box} className={`intro is-waiting intro-${kind}`} aria-hidden="true">
      {kind === 'home' ? <HomeScene img={img} /> : <KelasScene />}
      <small>{skip}</small>
    </div>
  )
}

// Perpindahan beranda <-> kelas: layar ditutup balok, lalu halaman tujuan memutar pembukanya.
export function usePageWipe() {
  useEffect(() => {
    let wipe
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced()) return
      if (a.origin !== location.origin || a.hash || a.pathname === location.pathname || !['/', '/kelas/'].includes(a.pathname)) return
      e.preventDefault()
      if (wipe) return
      wipe = document.createElement('div')
      wipe.className = 'wipe'
      wipe.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="--d:${((i * 7) % 11) * 24}ms"></i>`).join('')
      document.body.append(wipe)
      setTimeout(() => { location.href = a.href }, 560)
    }
    // Tombol kembali bisa memunculkan halaman dari cache lengkap dengan baloknya
    const onShow = (e) => { if (e.persisted) { wipe?.remove(); wipe = null } }
    document.addEventListener('click', onClick)
    addEventListener('pageshow', onShow)
    return () => { document.removeEventListener('click', onClick); removeEventListener('pageshow', onShow) }
  }, [])
}
