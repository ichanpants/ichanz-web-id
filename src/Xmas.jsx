import { useEffect, useState } from 'react'
import { WaIcon } from './ui.jsx'

const BULBS = ['#E5484D', '#F5B82E', '#25D366', '#5BA8E8']

export function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => (
        <span key={i} style={{ '--c': BULBS[i % 4], animationDelay: `${(i % 4) * 0.35}s` }} />
      ))}
    </div>
  )
}

export function Snow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          className="flake"
          style={{
            left: `${(i * 47) % 100}%`,
            width: 4 + (i % 3) * 2,
            height: 4 + (i % 3) * 2,
            animationDuration: `${9 + (i % 5) * 2}s`,
            animationDelay: `-${(i * 13) % 17}s`,
          }}
        />
      ))}
    </div>
  )
}

export function Bubble({ messages }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => n + 1), 4200)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="absolute top-0 right-0 w-[78%] sm:w-[70%] min-h-[78px] z-10 bg-card border-2 border-navy rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[13px] sm:text-sm text-body shadow-lg floaty">
      <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-accent mb-1">
        <WaIcon className="w-3 h-3 text-wa" /> ichanz
      </span>
      <span key={i} className="pop-in block">{messages[i % messages.length]}</span>
    </div>
  )
}
