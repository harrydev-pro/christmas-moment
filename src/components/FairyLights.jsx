const COLORS = ['#f3dc9a', '#e0b955', '#ff8a7a', '#fff3d1']

/** A draped string of warm fairy lights across the top of the screen. */
export default function FairyLights() {
  const bulbs = Array.from({ length: 22 }, (_, i) => {
    const x = 20 + i * 46
    // follow two gentle swoops of the wire
    const t = (i % 11) / 10
    const y = 14 + Math.sin(t * Math.PI) * 26
    return { x, y, c: COLORS[i % COLORS.length], d: (i * 0.37) % 2.4 }
  })

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 w-full sm:h-20"
      viewBox="0 0 1000 70"
      preserveAspectRatio="none"
    >
      <path
        d="M0 12 Q250 62 500 12 Q750 62 1000 12"
        fill="none"
        stroke="#0a2219"
        strokeWidth="2"
      />
      {bulbs.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y + 6} r="9" fill={b.c} opacity="0.18" />
          <ellipse
            className="bulb"
            style={{ animationDelay: `${b.d}s` }}
            cx={b.x}
            cy={b.y + 6}
            rx="3.4"
            ry="4.6"
            fill={b.c}
          />
        </g>
      ))}
    </svg>
  )
}
