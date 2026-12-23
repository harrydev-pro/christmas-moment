// Who may open what, on this device.
//
// Rules:
//  1. Every recipient needs their name AND their secret word.
//  2. The first person to unlock on a device "owns" that device: after that,
//     the device only ever opens their gifts. Nobody can open a second name.
//  3. After 5 wrong secret words, guessing pauses for 10 minutes.
//
// This is a frontend-only site, so these rules live in the browser
// (localStorage). They stop casual snooping, not a determined expert.

const OWNER = 'christmas-moments:device-owner'
const FAILS = 'christmas-moments:failed-attempts'
const MAX_TRIES = 5
const LOCK_MS = 10 * 60 * 1000

function get(k) {
  try {
    return localStorage.getItem(k)
  } catch {
    return null
  }
}
function set(k, v) {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* storage unavailable: rules hold for this visit only */
  }
}

/** Slug of the person this device belongs to, or null if nobody has unlocked yet. */
export const getDeviceOwner = () => get(OWNER)

/** True only if this device has been unlocked by exactly this recipient. */
export const isUnlocked = (r) => getDeviceOwner() === r.slug

/** Bind this device to a recipient. Refuses if it already belongs to someone else. */
export function claimDevice(r) {
  const owner = getDeviceOwner()
  if (owner && owner !== r.slug) return false
  set(OWNER, r.slug)
  set(FAILS, '[]')
  return true
}

function recentFails() {
  try {
    const list = JSON.parse(get(FAILS) || '[]')
    const now = Date.now()
    return Array.isArray(list) ? list.filter((t) => now - t < LOCK_MS) : []
  } catch {
    return []
  }
}

export function recordFailedAttempt() {
  set(FAILS, JSON.stringify([...recentFails(), Date.now()]))
}

/** Minutes left before guessing is allowed again (0 = not paused). */
export function lockoutMinutesLeft() {
  const fails = recentFails()
  if (fails.length < MAX_TRIES) return 0
  const oldest = fails[fails.length - MAX_TRIES]
  return Math.max(1, Math.ceil((oldest + LOCK_MS - Date.now()) / 60000))
}
