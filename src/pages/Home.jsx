import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gift, Search } from 'lucide-react'
import { findRecipient, matchByName, sender } from '../data/recipients.js'
import { getDeviceOwner } from '../utils/access.js'
import SecretGate from '../components/SecretGate.jsx'
import Wreath from '../components/Wreath.jsx'

const short = sender.shortName || sender.name

/**
 * The one shared link everybody receives.
 * Left: the sender's photo in a wreath and their Christmas greeting.
 * Right: "find your gifts" — name → secret word → their own gift room.
 * Once a device is unlocked it only ever opens that person's gifts.
 * It deliberately does NOT list recipients.
 */
export default function Home() {
  useEffect(() => {
    document.title = `Merry Christmas from ${short} · Christmas Moments`
  }, [])

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-6xl items-center gap-10 px-4 pb-16 pt-20 sm:pt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
      <Greeting />
      <Finder />
    </main>
  )
}

function Greeting() {
  return (
    <section aria-labelledby="hello" className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:items-center lg:items-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0, rotate: -6 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="w-[min(78vw,300px)] shrink-0"
        >
          <Wreath person={sender} />
        </motion.div>
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="font-hand text-3xl text-gold-soft">Christmas 2026</p>
          <h1 id="hello" className="mt-1 font-display text-[clamp(2.5rem,8vw,3.6rem)] font-bold leading-[1.03]">
            Merry Christmas,
            <br />
            my dear ones
          </h1>
          <p className="mt-3 text-lg text-cream/80">With love from {sender.name}</p>
        </motion.div>
      </div>

      <motion.article
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="paper relative mt-10 w-full max-w-2xl rounded-2xl px-6 pb-7 pt-9 text-left text-ink shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:px-9"
      >
        <span
          aria-hidden="true"
          className="absolute -top-4 left-8 rotate-[-4deg] rounded-md bg-berry px-3 py-1 text-sm font-bold text-gold-soft shadow"
        >
          A note from me
        </span>
        <p className="whitespace-pre-line font-hand text-[1.6rem] leading-[32px]">{sender.greeting}</p>
        <p className="mt-4 text-right font-hand text-[1.75rem] leading-8 text-berry">— {short} ♥</p>
      </motion.article>
    </section>
  )
}

function Finder() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [choices, setChoices] = useState([]) // when two people share a name
  const [pending, setPending] = useState(null) // recipient waiting for secret word
  const owner = findRecipient(getDeviceOwner() || '')

  function submit(e) {
    e.preventDefault()
    const found = matchByName(name)
    setChoices([])
    if (found.length === 0) return setNotFound(true)
    if (found.length > 1) return setChoices(found)
    setPending(found[0])
  }

  function back() {
    setPending(null)
    setChoices([])
    setName('')
  }

  let body
  if (owner) {
    body = (
      <>
        <p className="text-lg text-cream/90">Welcome back, {owner.name}! Your gifts are waiting.</p>
        <button
          type="button"
          onClick={() => navigate(`/gift/${owner.slug}`)}
          className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-berry px-8 text-xl font-bold text-cream ring-2 ring-gold/60 hover:bg-berry-dark"
        >
          <Gift size={22} aria-hidden="true" /> Go to my gifts
        </button>
        <p className="mt-4 text-sm text-cream/70">
          This device opens {owner.name}’s gifts only. Everyone else, please use your own phone or computer.
        </p>
      </>
    )
  } else if (pending) {
    body = <SecretGate recipient={pending} onUnlock={() => navigate(`/gift/${pending.slug}`)} onBack={back} />
  } else {
    body = (
      <>
        <p className="text-cream/90">I wrapped a few surprises for you. Type your name to find them.</p>
        <form onSubmit={submit} className="mt-5">
          <label htmlFor="your-name" className="mb-2 block font-semibold text-gold-soft">
            Your name
          </label>
          <div className="flex gap-2">
            <input
              id="your-name"
              name="your-name"
              autoComplete="given-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setNotFound(false)
                setChoices([])
              }}
              aria-invalid={notFound}
              aria-describedby="name-help"
              placeholder="Your first name"
              className="min-h-13 w-full flex-1 rounded-2xl border-2 border-gold/50 bg-cream px-4 text-lg text-ink placeholder:text-ink/45 focus:border-gold"
            />
            <button
              type="submit"
              aria-label="Find my gifts"
              className="inline-flex min-h-13 min-w-13 items-center justify-center rounded-2xl bg-berry px-4 text-cream hover:bg-berry-dark"
            >
              <Search size={22} aria-hidden="true" />
            </button>
          </div>
          <p id="name-help" role="status" className="mt-2 min-h-6 text-sm text-cream/80">
            {notFound &&
              'Hmm, no gifts under that name yet. Try your first name, or the name the family calls you.'}
          </p>
        </form>

        {choices.length > 1 && (
          <div className="mt-2">
            <p className="mb-2 font-semibold text-gold-soft">Which one are you?</p>
            <div className="flex flex-col gap-2">
              {choices.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => setPending(r)}
                  className="min-h-12 rounded-2xl bg-cream/10 px-4 text-left text-lg font-semibold hover:bg-cream/20"
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </>
    )
  }

  return (
    <motion.section
      aria-labelledby="find-title"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mx-auto w-full max-w-md rounded-3xl border border-gold/40 bg-pine-950/70 p-6 shadow-[0_30px_70px_rgb(0_0_0/0.45)] backdrop-blur-sm sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-berry ring-2 ring-gold/60">
          <Gift size={24} className="text-gold-soft" aria-hidden="true" />
        </span>
        <h2 id="find-title" className="font-display text-[clamp(1.7rem,6vw,2.1rem)] leading-tight">
          Find your gifts
        </h2>
      </div>
      {body}
    </motion.section>
  )
}
