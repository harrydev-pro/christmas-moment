import { useCallback, useEffect, useState } from 'react'

const key = (slug) => `christmas-moments:opened:${slug}`

function read(slug) {
  try {
    const v = JSON.parse(localStorage.getItem(key(slug)) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

/**
 * Remembers which gifts this recipient has opened, on this device.
 * Stored per slug so two people on one phone never mix up states.
 */
export function useOpenedGifts(slug) {
  const [opened, setOpened] = useState(() => read(slug))

  useEffect(() => setOpened(read(slug)), [slug])

  const markOpened = useCallback(
    (id) => {
      setOpened((prev) => {
        if (prev.includes(id)) return prev
        const next = [...prev, id]
        try {
          localStorage.setItem(key(slug), JSON.stringify(next))
        } catch {
          /* storage unavailable — state still works for this visit */
        }
        return next
      })
    },
    [slug],
  )

  return { opened, markOpened }
}
