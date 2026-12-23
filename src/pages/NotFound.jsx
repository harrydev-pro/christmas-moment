import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/** Friendly page for unknown recipient slugs or unknown paths. */
export default function NotFound({ slug }) {
  useEffect(() => {
    document.title = 'Gift not found · Christmas Moments'
  }, [])

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <motion.svg
        viewBox="0 0 120 120"
        className="w-32"
        initial={{ rotate: -8 }}
        animate={{ rotate: [-8, 8, -8] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <rect x="18" y="50" width="84" height="58" rx="5" fill="#185640" />
        <rect x="52" y="50" width="16" height="58" fill="#e0b955" />
        <rect x="12" y="38" width="96" height="16" rx="4" fill="#1f6b4f" />
        <text x="60" y="34" textAnchor="middle" fontSize="30" fill="#f3dc9a" fontFamily="Fraunces, serif">?</text>
      </motion.svg>
      <h1 className="mt-6 font-display text-[clamp(2rem,8vw,2.8rem)] leading-[1.05] text-gold-soft">
        We couldn’t find this gift
      </h1>
      <p className="mt-4 text-lg text-cream/85">
        {slug ? (
          <>
            There’s no gift wrapped under the name “<span className="font-semibold">{slug}</span>” yet.
          </>
        ) : (
          'This page doesn’t exist.'
        )}{' '}
        Go back to the start and type your name to find your gifts.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-12 items-center rounded-full bg-berry px-6 text-lg font-bold text-cream ring-2 ring-gold/60 hover:bg-berry-dark"
      >
        Find my gifts
      </Link>
      <p className="mt-4 text-cream/70">If it still doesn’t work, ask the person who sent you the link.</p>
    </main>
  )
}
