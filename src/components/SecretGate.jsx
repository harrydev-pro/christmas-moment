import { useState } from 'react'
import { KeyRound } from 'lucide-react'
import { checkSecret } from '../data/recipients.js'
import { claimDevice, lockoutMinutesLeft, recordFailedAttempt } from '../utils/access.js'

/** Asks for the recipient's secret word, then binds this device to them. */
export default function SecretGate({ recipient, onUnlock, onBack }) {
  const [word, setWord] = useState('')
  const [msg, setMsg] = useState('')
  const [wait, setWait] = useState(lockoutMinutesLeft)

  function submit(e) {
    e.preventDefault()
    const left = lockoutMinutesLeft()
    if (left) return setWait(left)
    if (checkSecret(recipient, word)) {
      if (claimDevice(recipient)) onUnlock()
      else setMsg('This device has already opened someone else’s gifts.')
      return
    }
    recordFailedAttempt()
    const now = lockoutMinutesLeft()
    setWait(now)
    setMsg(now ? '' : 'That’s not quite it. Try again, or ask the person who sent you the link.')
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm text-left">
      <label htmlFor="secret" className="mb-2 flex items-center gap-2 font-semibold text-gold-soft">
        <KeyRound size={18} aria-hidden="true" /> Hi {recipient.name}! What's your secret word?
      </label>
      <input
        id="secret"
        name="secret"
        autoComplete="off"
        autoCapitalize="none"
        autoFocus
        disabled={wait > 0}
        value={word}
        onChange={(e) => {
          setWord(e.target.value)
          setMsg('')
        }}
        aria-invalid={!!msg}
        aria-describedby="secret-help"
        className="min-h-13 w-full rounded-2xl border-2 border-gold/50 bg-cream px-4 text-lg text-ink placeholder:text-ink/45 focus:border-gold disabled:opacity-60"
        placeholder="Type it here"
      />
      <p id="secret-help" role="status" className="mt-2 min-h-6 text-sm text-cream/80">
        {wait > 0
          ? `Too many tries. Please wait about ${wait} minute${wait === 1 ? '' : 's'} and try again.`
          : msg || 'The person who sent you this link gave you a secret word.'}
      </p>
      <p className="mt-1 text-sm text-cream/65">
        Once you unlock, this phone or computer will only open {recipient.name}’s gifts.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={wait > 0}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-berry px-6 text-lg font-bold text-cream hover:bg-berry-dark disabled:opacity-60"
        >
          Unwrap my gifts
        </button>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-12 items-center rounded-full px-4 text-cream/80 hover:text-cream hover:underline"
          >
            Not {recipient.name}?
          </button>
        )}
      </div>
    </form>
  )
}
