import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { sender, wishFor } from '../data/recipients.js'

/** Gift 3 — shake a snow globe to reveal a wish for 2027. */
export default function WishGift({ recipient }) {
  const reduce = useReducedMotion()
  const globe = useAnimationControls()
  const [stage, setStage] = useState('still') // still | shaking | revealed
  const wish = wishFor(recipient)
  const short = sender.shortName || sender.name

  // snowflakes inside the glass
  const flakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        x: 60 + Math.random() * 120,
        y: 150 - Math.random() * 25,
        r: 1.5 + Math.random() * 2.5,
        tx: 55 + Math.random() * 130,
        ty: 40 + Math.random() * 120,
        d: 1.4 + Math.random() * 1.6,
      })),
    [],
  )

  async function shake() {
    if (reduce) return setStage('revealed')
    setStage('shaking')
    await globe.start({
      rotate: [0, -12, 12, -9, 9, -4, 0],
      x: [0, -10, 10, -7, 7, 0],
      transition: { duration: 0.9 },
    })
    setTimeout(() => setStage('revealed'), 500)
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-5 text-center font-display text-[clamp(1.9rem,7vw,2.6rem)] leading-tight text-gold-soft">
        A wish for 2027
      </h2>

      <motion.div animate={globe} className="w-full max-w-[260px]" style={{ originY: 1 }}>
        <svg viewBox="0 0 240 250" className="w-full drop-shadow-[0_18px_26px_rgb(0_0_0/0.45)]" aria-hidden="true">
          <defs>
            <radialGradient id="glass" cx="40%" cy="35%" r="70%">
              <stop offset="0" stopColor="#3b8f6a" />
              <stop offset="1" stopColor="#0b2e22" />
            </radialGradient>
            <linearGradient id="base" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#c2303c" />
              <stop offset="1" stopColor="#6e1019" />
            </linearGradient>
            <clipPath id="inside">
              <circle cx="120" cy="105" r="88" />
            </clipPath>
          </defs>
          <circle cx="120" cy="105" r="92" fill="url(#glass)" />
          <g clipPath="url(#inside)">
            {/* snowy ground */}
            <ellipse cx="120" cy="178" rx="100" ry="26" fill="#fbf4e4" />
            {/* tree */}
            <path d="M120 60 L150 110 H134 L158 145 H82 L106 110 H90Z" fill="#1f7a52" stroke="#0f4a31" strokeWidth="2" />
            <rect x="113" y="145" width="14" height="14" fill="#6b4029" />
            <path d="M120 50 l4 8 9 1 -7 6 2 9 -8-5 -8 5 2-9 -7-6 9-1z" fill="#e0b955" />
            <circle cx="112" cy="98" r="4" fill="#b3202e" />
            <circle cx="132" cy="122" r="4" fill="#e0b955" />
            <circle cx="104" cy="132" r="4" fill="#f3dc9a" />
            <circle cx="140" cy="138" r="4" fill="#b3202e" />
            {/* tiny gift */}
            <rect x="150" y="150" width="18" height="14" rx="2" fill="#e0b955" />
            <rect x="157" y="150" width="4" height="14" fill="#b3202e" />
            {/* snow */}
            {flakes.map((f) => (
              <motion.circle
                key={f.id}
                r={f.r}
                fill="#fff"
                initial={{ cx: f.x, cy: f.y, opacity: 0.9 }}
                animate={
                  stage === 'still'
                    ? { cx: f.x, cy: f.y }
                    : { cx: [f.x, f.tx, f.tx + 6], cy: [f.y, f.ty, f.y], opacity: [0.9, 1, 0.9] }
                }
                transition={{ duration: f.d + 1.2, ease: 'easeInOut' }}
              />
            ))}
          </g>
          {/* glass shine */}
          <path d="M62 60 C75 38 98 26 120 24" stroke="#fff" strokeOpacity=".45" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="120" cy="105" r="92" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
          {/* base */}
          <path d="M44 182 H196 L212 236 H28Z" fill="url(#base)" />
          <rect x="36" y="176" width="168" height="12" rx="6" fill="#e0b955" />
          <text x="120" y="221" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fill="#f3dc9a">
            2027
          </text>
        </svg>
      </motion.div>

      <AnimatePresence mode="wait">
        {stage !== 'revealed' ? (
          <motion.div key="ask" exit={{ opacity: 0 }} className="mt-6 flex flex-col items-center text-center">
            <p className="max-w-sm text-cream/90">
              {recipient.name}, there’s a wish for your new year inside. Give it a shake!
            </p>
            <button
              type="button"
              onClick={shake}
              disabled={stage === 'shaking'}
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-berry px-6 text-lg font-bold text-cream shadow-lg hover:bg-berry-dark disabled:opacity-80"
            >
              <Sparkles size={20} aria-hidden="true" />
              {stage === 'shaking' ? 'Shaking…' : 'Shake the snow globe'}
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="wish"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="paper mt-6 w-full max-w-md rounded-2xl px-6 py-6 text-center text-ink shadow-[0_20px_50px_rgb(0_0_0/0.45)]"
            aria-live="polite"
          >
            <p className="text-sm font-bold text-berry">My wish for you, {recipient.name}</p>
            <p className="mt-3 font-hand text-[1.75rem] leading-8">{wish}</p>
            <p className="mt-4 font-hand text-2xl text-berry">— {short}</p>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  )
}
