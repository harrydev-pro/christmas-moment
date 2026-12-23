import Portrait from './Portrait.jsx'

const GREENS = ['#1f7a52', '#185640', '#2a8f62', '#11402f']

/** A pine-and-holly wreath with a red bow, framing a portrait in the middle. */
export default function Wreath({ person, className = '' }) {
  const leaves = Array.from({ length: 44 }, (_, i) => {
    const a = (i / 44) * Math.PI * 2
    const r = 168 + (i % 2 ? 10 : -6)
    return {
      x: 200 + Math.cos(a) * r,
      y: 200 + Math.sin(a) * r,
      rot: (a * 180) / Math.PI + 90 + (i % 3 ? 28 : -28),
      c: GREENS[i % GREENS.length],
    }
  })
  const berries = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 + 0.2
    return { x: 200 + Math.cos(a) * 176, y: 200 + Math.sin(a) * 176 }
  })
  const lights = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + 0.11
    return { x: 200 + Math.cos(a) * 190, y: 200 + Math.sin(a) * 190, d: (i * 0.29) % 2.4 }
  })

  return (
    <div className={`relative aspect-square ${className}`}>
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-gold/25 blur-3xl" />
      {/* the photo sits inside the ring */}
      <div className="absolute inset-[18%]">
        <Portrait
          recipient={person}
          className="aspect-square h-full w-full rounded-full border-[5px] border-gold shadow-[0_0_0_6px_rgb(6_29_21/0.9),0_20px_50px_rgb(0_0_0/0.5)]"
        />
      </div>
      <svg viewBox="0 0 400 400" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        {leaves.map((l, i) => (
          <ellipse
            key={i}
            cx={l.x}
            cy={l.y}
            rx="11"
            ry="30"
            fill={l.c}
            stroke="#0b2e22"
            strokeWidth="1.5"
            transform={`rotate(${l.rot} ${l.x} ${l.y})`}
          />
        ))}
        {lights.map((l, i) => (
          <circle key={`l${i}`} className="bulb" style={{ animationDelay: `${l.d}s` }} cx={l.x} cy={l.y} r="4" fill="#f3dc9a" />
        ))}
        {berries.map((b, i) => (
          <g key={`b${i}`}>
            <circle cx={b.x} cy={b.y} r="9" fill="#b3202e" />
            <circle cx={b.x + 9} cy={b.y + 6} r="7" fill="#c2303c" />
            <circle cx={b.x - 3} cy={b.y - 3} r="2.5" fill="#fff" opacity=".6" />
          </g>
        ))}
        {/* bow */}
        <g transform="translate(200 372)">
          <path d="M0 0 C-40 -36 -70 -10 -54 10 C-44 22 -16 12 0 0Z" fill="#b3202e" stroke="#8a1622" strokeWidth="2" />
          <path d="M0 0 C40 -36 70 -10 54 10 C44 22 16 12 0 0Z" fill="#b3202e" stroke="#8a1622" strokeWidth="2" />
          <path d="M-6 4 L-26 40 L-12 36 L-4 46Z M6 4 L26 40 L12 36 L4 46Z" fill="#8a1622" />
          <circle r="11" fill="#c2303c" stroke="#8a1622" strokeWidth="2" />
        </g>
      </svg>
    </div>
  )
}
