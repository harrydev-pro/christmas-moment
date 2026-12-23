import { motion } from 'framer-motion'
import { sender } from '../data/recipients.js'

/** Gift 1 — the sender's personal letter, unfolding on warm paper. */
export default function MessageGift({ recipient }) {
  return (
    <div>
      <h2 className="mb-5 text-center font-display text-[clamp(1.9rem,7vw,2.6rem)] leading-tight text-gold-soft">
        A message for you
      </h2>
      <motion.article
        initial={{ rotateX: -70, opacity: 0, transformPerspective: 900 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 }}
        style={{ transformOrigin: 'top center' }}
        className="paper relative rounded-2xl px-6 py-8 text-ink shadow-[0_20px_50px_rgb(0_0_0/0.45)] sm:px-10"
      >
        {/* wax seal */}
        <div
          aria-hidden="true"
          className="absolute -top-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-berry font-display text-lg font-bold text-gold-soft shadow-md ring-4 ring-berry-dark/40"
        >
          {(sender.shortName || sender.name)[0]}
        </div>
        <p className="whitespace-pre-line font-hand text-[1.65rem] leading-[32px]">
          {recipient.message}
        </p>
        <p className="mt-6 text-right font-hand text-[1.65rem] leading-8">
          With love,
          <br />
          <span className="text-berry">{sender.shortName || sender.name}</span>
        </p>
      </motion.article>
    </div>
  )
}
