import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'

const COLORS = ['#e0b955', '#f3dc9a', '#b3202e', '#fbf4e4', '#2f8a63']

/** A short, soft burst of confetti and gold sparkles. Skipped under reduced motion. */
export default function Confetti({ count = 36 }) {
  const reduce = useReducedMotion()
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 520,
        y: -(140 + Math.random() * 260),
        r: Math.random() * 540 - 270,
        w: 6 + Math.random() * 6,
        h: Math.random() > 0.5 ? 6 + Math.random() * 4 : 12 + Math.random() * 6,
        c: COLORS[i % COLORS.length],
        round: Math.random() > 0.6,
      })),
    [count],
  )
  if (reduce) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className="absolute"
          style={{ width: b.w, height: b.h, background: b.c, borderRadius: b.round ? 999 : 2 }}
          initial={{ x: 0, y: 40, opacity: 1, rotate: 0 }}
          animate={{ x: b.x, y: [40, b.y, b.y + 420], opacity: [1, 1, 0], rotate: b.r }}
          transition={{ duration: 1.6, ease: 'easeOut', times: [0, 0.35, 1] }}
        />
      ))}
    </div>
  )
}
