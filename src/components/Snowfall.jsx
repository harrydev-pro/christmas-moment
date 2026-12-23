import { useMemo } from 'react'

/** Gentle CSS snowfall. Static (no motion) under prefers-reduced-motion. */
export default function Snowfall({ count = 45 }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 2 + Math.random() * 4
        return {
          id: i,
          left: Math.random() * 100,
          size,
          opacity: 0.25 + Math.random() * 0.55,
          duration: 9 + Math.random() * 12,
          delay: -Math.random() * 20,
          drift: `${(Math.random() - 0.5) * 80}px`,
          // used only when motion is reduced (flakes sit still)
          restTop: Math.random() * 100,
        }
      }),
    [count],
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="flake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': f.drift,
            bottom: `${f.restTop}%`,
          }}
        />
      ))}
    </div>
  )
}
