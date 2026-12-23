import { useState } from 'react'

/** Initials from a display name: "Grandma Rose" → "GR". */
export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

/**
 * The recipient's photo, cropped with object-fit: cover (never stretched).
 * Falls back to a festive initials badge if the photo is missing or fails.
 */
export default function Portrait({ recipient, className = '' }) {
  const [failed, setFailed] = useState(false)
  const showPhoto = recipient.photo && !failed

  return (
    <div className={`relative isolate overflow-hidden bg-pine-700 ${className}`}>
      {showPhoto ? (
        <img
          src={recipient.photo}
          alt={`Portrait of ${recipient.name}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          style={{
            objectPosition: recipient.photoPosition || 'center',
            transform: recipient.photoZoom ? `scale(${recipient.photoZoom})` : undefined,
            transformOrigin: recipient.photoPosition || 'center',
          }}
        />
      ) : (
        <div
          role="img"
          aria-label={`${recipient.name} (no photo yet)`}
          className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1f6b4f,#0b2e22)]"
        >
          <span className="font-display text-[clamp(2.5rem,12vw,4.5rem)] font-bold text-gold-soft">
            {initials(recipient.name)}
          </span>
        </div>
      )}
    </div>
  )
}
