import { useEffect, useState } from 'react'

// Animasi pembuka: sekali per sesi, ±2 detik, bisa dilewati dengan klik/tombol apa pun.
const shouldPlay = () => {
  try {
    if (location.hash || sessionStorage.getItem('intro')) return false
    return !matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

const TILES = Array.from({ length: 40 }, (_, i) => i)
const NAME = 'ichanz.web.id'

export default function Intro({ img, skip }) {
  const [phase, setPhase] = useState(() => (shouldPlay() ? 'play' : 'done'))

  useEffect(() => {
    if (phase === 'done') return
    if (phase === 'out') {
      const id = setTimeout(() => setPhase('done'), 750)
      return () => clearTimeout(id)
    }
    const leave = () => {
      try { sessionStorage.setItem('intro', '1') } catch { /* penyimpanan diblokir */ }
      setPhase('out')
    }
    const id = setTimeout(leave, 1900)
    addEventListener('keydown', leave)
    addEventListener('wheel', leave, { passive: true })
    addEventListener('touchmove', leave, { passive: true })
    addEventListener('pointerdown', leave)
    return () => {
      clearTimeout(id)
      removeEventListener('keydown', leave)
      removeEventListener('wheel', leave)
      removeEventListener('touchmove', leave)
      removeEventListener('pointerdown', leave)
    }
  }, [phase])

  if (phase === 'done') return null
  return (
    <div className={'intro ' + (phase === 'out' ? 'intro-out' : '')} aria-hidden="true">
      <div className="intro-tiles">
        {TILES.map((i) => <i key={i} style={{ '--d': `${((i * 7) % 11) * 28}ms` }} />)}
      </div>
      <div className="intro-stage">
        <div className="intro-photo"><img src={img} alt="" width="1024" height="1024" /></div>
        <p className="intro-name">
          <b>&lt;/&gt;</b>{' '}
          {[...NAME].map((c, i) => <span key={i} style={{ animationDelay: `${450 + i * 55}ms` }}>{c}</span>)}
          <em />
        </p>
        <div className="intro-bar"><i /></div>
        <small>{skip}</small>
      </div>
    </div>
  )
}
