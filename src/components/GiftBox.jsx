import { motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { Check, Gift } from 'lucide-react'
import { useState } from 'react'

/**
 * A wrapped gift box. Tapping it plays a short shake → lid lift → glow,
 * then calls onOpen(). Under reduced motion it opens straight away.
 */
export default function GiftBox({ gift, opened, onOpen, index }) {
  const reduce = useReducedMotion()
  const box = useAnimationControls()
  const lid = useAnimationControls()
  const glow = useAnimationControls()
  const [busy, setBusy] = useState(false)

  async function handleClick(e) {
    if (busy) return
    const trigger = e.currentTarget
    if (reduce) return onOpen(trigger)
    setBusy(true)
    await box.start({
      rotate: [0, -6, 6, -4, 4, 0],
      y: [0, -6, 0, -3, 0],
      transition: { duration: 0.45 },
    })
    glow.start({ opacity: [0, 1, 0.6], scale: [0.6, 1.25, 1.1], transition: { duration: 0.45 } })
    await lid.start({ y: -34, rotate: -14, transition: { type: 'spring', stiffness: 260, damping: 14 } })
    setBusy(false)
    onOpen(trigger)
    // settle the lid back so it looks re-wrapped-but-opened behind the modal
    lid.start({ y: 0, rotate: 0, transition: { delay: 0.3 } })
    glow.start({ opacity: 0, transition: { delay: 0.3 } })
  }

  const { wrap, ribbon, shade } = gift.colors

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={`${gift.label}${opened ? ' — opened, tap to see again' : ' — tap to open'}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.12 }}
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="group flex w-full flex-col items-center gap-3 rounded-3xl p-3 text-center"
    >
      <motion.div animate={box} className="relative w-full max-w-[220px]">
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={glow}
          className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgb(243_220_154/0.75),transparent_65%)]"
        />
        <svg viewBox="0 0 200 200" className="relative w-full drop-shadow-[0_14px_18px_rgb(0_0_0/0.35)]">
          {/* floor shadow */}
          <ellipse cx="100" cy="190" rx="78" ry="8" fill="#000" opacity="0.25" />
          {/* box body */}
          <rect x="30" y="86" width="140" height="102" rx="6" fill={wrap} />
          <rect x="30" y="86" width="140" height="102" rx="6" fill="url(#shine)" />
          <rect x="128" y="86" width="42" height="102" rx="6" fill={shade} opacity="0.35" />
          <rect x="88" y="86" width="24" height="102" fill={ribbon} />
          <rect x="88" y="86" width="6" height="102" fill="#fff" opacity="0.25" />
          {/* lid + bow */}
          <motion.g animate={lid} style={{ originX: '100px', originY: '86px' }}>
            <rect x="22" y="64" width="156" height="28" rx="6" fill={wrap} />
            <rect x="22" y="64" width="156" height="10" rx="5" fill="#fff" opacity="0.18" />
            <rect x="140" y="64" width="38" height="28" rx="6" fill={shade} opacity="0.35" />
            <rect x="86" y="64" width="28" height="28" fill={ribbon} />
            <path d="M100 64 C70 30, 42 46, 62 62 C70 68, 88 66, 100 64Z" fill={ribbon} />
            <path d="M100 64 C130 30, 158 46, 138 62 C130 68, 112 66, 100 64Z" fill={ribbon} />
            <path d="M100 64 C78 42, 58 50, 68 60" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="3" />
            <path d="M100 64 C122 42, 142 50, 132 60" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="3" />
            <circle cx="100" cy="64" r="9" fill={ribbon} />
            <circle cx="97" cy="61" r="3" fill="#fff" opacity="0.4" />
          </motion.g>
          <defs>
            <linearGradient id="shine" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
              <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {opened && (
          <span className="absolute right-1 top-1 inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-sm font-bold text-pine-900 shadow-lg">
            <Check size={15} strokeWidth={3} aria-hidden="true" /> Opened
          </span>
        )}
      </motion.div>

      <span className="font-display text-xl font-semibold text-cream">{gift.label}</span>
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-4 text-sm font-semibold text-gold-soft group-hover:bg-gold/10">
        <Gift size={16} aria-hidden="true" />
        {opened ? 'See it again' : 'Tap to open'}
      </span>
    </motion.button>
  )
}
