import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Loader2 } from 'lucide-react'
import { createFramedImage, downloadFramedImage } from '../utils/createFramedImage.js'

/**
 * Gift 2 — the recipient's portrait in a festive frame.
 * The preview IS the downloadable image (same canvas renderer), so what
 * they see is exactly what they save.
 */
export default function PhotoFrame({ recipient }) {
  const [preview, setPreview] = useState(null)
  const [status, setStatus] = useState('idle') // idle | saving | saved | error

  useEffect(() => {
    let alive = true
    let url
    createFramedImage(recipient).then((canvas) =>
      canvas.toBlob((blob) => {
        if (!alive || !blob) return
        url = URL.createObjectURL(blob)
        setPreview(url)
      }, 'image/png'),
    )
    return () => {
      alive = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [recipient])

  async function save() {
    setStatus('saving')
    try {
      await downloadFramedImage(recipient)
      setStatus('saved')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-5 text-center font-display text-[clamp(1.9rem,7vw,2.6rem)] leading-tight text-gold-soft">
        A frame to keep
      </h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 }}
        className="aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-pine-800 shadow-[0_24px_60px_rgb(0_0_0/0.5)]"
      >
        {preview ? (
          <img
            src={preview}
            alt={`${recipient.name}'s photo in a Christmas frame that says Merry Christmas 2026`}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-cream/70">
            <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
            <span className="ml-2">Framing your photo…</span>
          </div>
        )}
      </motion.div>

      <button
        type="button"
        onClick={save}
        disabled={status === 'saving'}
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 text-lg font-bold text-pine-950 shadow-lg hover:bg-gold-soft disabled:opacity-70"
      >
        {status === 'saving' ? (
          <Loader2 size={20} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
        ) : (
          <Download size={20} aria-hidden="true" />
        )}
        Save your frame
      </button>
      <p role="status" className="mt-3 min-h-6 text-center text-sm text-cream/80">
        {status === 'saved' && 'Saved! Look for it in your downloads or photos.'}
        {status === 'error' && 'Sorry, that didn’t work. Try pressing and holding the picture to save it.'}
        {status === 'idle' && 'Tip: on a phone you can also press and hold the picture to save it.'}
      </p>
    </div>
  )
}
