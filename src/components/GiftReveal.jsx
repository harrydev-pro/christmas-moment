import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef } from 'react'
import Confetti from './Confetti.jsx'

/**
 * Full-screen reveal panel for an opened gift.
 * Accessible dialog: focus moves in, Escape closes, focus returns to the box.
 */
export default function GiftReveal({ open, title, onClose, children }) {
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => panel.current?.focus(), 50)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        // simple focus trap
        const f = panel.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        )
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-pine-950/85 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <Confetti />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="relative mx-auto flex min-h-full w-full max-w-xl flex-col px-4 pb-10 pt-4 outline-none sm:pt-10"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <button
              type="button"
              onClick={onClose}
              className="mb-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-cream/10 px-4 font-semibold text-cream hover:bg-cream/20"
            >
              <ArrowLeft size={18} aria-hidden="true" /> Back to your gifts
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
