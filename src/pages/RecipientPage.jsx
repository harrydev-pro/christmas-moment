import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Gift, RotateCcw, Sparkles } from 'lucide-react'
import { findRecipient, sender } from '../data/recipients.js'
import { useOpenedGifts } from '../utils/useOpenedGifts.js'
import Portrait from '../components/Portrait.jsx'
import GiftBox from '../components/GiftBox.jsx'
import GiftReveal from '../components/GiftReveal.jsx'
import MessageGift from '../components/MessageGift.jsx'
import PhotoFrame from '../components/PhotoFrame.jsx'
import WishGift from '../components/WishGift.jsx'
import SecretGate from '../components/SecretGate.jsx'
import { getDeviceOwner, isUnlocked } from '../utils/access.js'
import NotFound from './NotFound.jsx'

const GIFTS = [
  {
    id: 'message',
    label: 'A message for you',
    colors: { wrap: '#b3202e', ribbon: '#e0b955', shade: '#5c0f17' },
    Content: MessageGift,
  },
  {
    id: 'frame',
    label: 'A frame to keep',
    colors: { wrap: '#e0b955', ribbon: '#b3202e', shade: '#7a5a17' },
    Content: PhotoFrame,
  },
  {
    id: 'wish',
    label: 'A wish for 2027',
    colors: { wrap: '#fbf4e4', ribbon: '#185640', shade: '#9c8a63' },
    Content: WishGift,
  },
]

export default function RecipientPage() {
  const { slug } = useParams()
  const recipient = findRecipient(slug)
  if (!recipient) return <NotFound slug={slug} />
  // key → fully reset state when moving between recipients
  return <Gate key={recipient.slug} recipient={recipient} />
}

/**
 * Nothing personal is shown until the right person proves who they are:
 *  - device already belongs to this recipient → show their gifts
 *  - device belongs to someone else → refuse (one person per device)
 *  - nobody yet → ask for this recipient's secret word
 */
function Gate({ recipient }) {
  const navigate = useNavigate()
  const [unlocked, setUnlocked] = useState(() => isUnlocked(recipient))
  const owner = findRecipient(getDeviceOwner() || '')

  if (unlocked) return <GiftExperience recipient={recipient} />

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="mb-6 font-display text-[clamp(2.2rem,9vw,3.4rem)] leading-[1.05]">Christmas Moments</h1>
      {owner ? (
        <div className="max-w-sm">
          <p className="text-lg text-cream/85">
            This device has already opened {owner.name}’s gifts, so it can’t open anyone else’s.
          </p>
          <p className="mt-2 text-cream/70">Each person opens their gifts on their own phone or computer.</p>
          <Link
            to={`/gift/${owner.slug}`}
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-berry px-6 text-lg font-bold text-cream ring-2 ring-gold/60 hover:bg-berry-dark"
          >
            Go to {owner.name}’s gifts
          </Link>
        </div>
      ) : (
        <SecretGate recipient={recipient} onUnlock={() => setUnlocked(true)} onBack={() => navigate('/')} />
      )}
    </main>
  )
}

function GiftExperience({ recipient }) {
  const { opened, markOpened } = useOpenedGifts(recipient.slug)
  // Returning visitors who already opened something go straight to the room.
  const [stage, setStage] = useState(opened.length ? 'room' : 'welcome')
  const [active, setActive] = useState(null)
  const lastTrigger = useRef(null)

  useEffect(() => {
    document.title = `Merry Christmas, ${recipient.name}! · Christmas Moments`
  }, [recipient.name])

  const openGift = (id, trigger) => {
    lastTrigger.current = trigger
    markOpened(id)
    setActive(id)
  }

  const close = useCallback(() => {
    setActive(null)
    setTimeout(() => lastTrigger.current?.focus(), 60)
  }, [])

  const allOpened = GIFTS.every((g) => opened.includes(g.id))
  const current = GIFTS.find((g) => g.id === active)

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-12 pt-20 sm:pt-24">
      <AnimatePresence mode="wait">
        {stage === 'welcome' ? (
          <Welcome key="welcome" recipient={recipient} onStart={() => setStage('room')} />
        ) : (
          <motion.section
            key="room"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby="room-title"
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-4">
              <Portrait
                recipient={recipient}
                className="h-16 w-16 shrink-0 rounded-full ring-2 ring-gold sm:h-20 sm:w-20"
              />
              <div>
                <p className="text-gold-soft">Your gift room</p>
                <h1 id="room-title" className="font-display text-[clamp(1.8rem,6vw,2.8rem)] leading-[1.05]">
                  {recipient.name}, pick a gift
                </h1>
              </div>
            </div>
            <p className="mt-3 text-center text-cream/80" aria-live="polite">
              {opened.length} of {GIFTS.length} opened
            </p>

            <AnimatePresence>
              {allOpened && <Completion recipient={recipient} />}
            </AnimatePresence>

            <ul className="mt-8 grid w-full grid-cols-1 gap-6 min-[520px]:grid-cols-3 sm:gap-8">
              {GIFTS.map((g, i) => (
                <li key={g.id} className="flex justify-center">
                  <GiftBox
                    gift={g}
                    index={i}
                    opened={opened.includes(g.id)}
                    onOpen={(trigger) => openGift(g.id, trigger)}
                  />
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setStage('welcome')}
              className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-cream/75 underline-offset-4 hover:text-cream hover:underline"
            >
              Back to the welcome page
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <GiftReveal open={!!current} title={current?.label ?? ''} onClose={close}>
        {current && <current.Content recipient={recipient} />}
      </GiftReveal>
    </main>
  )
}

function Welcome({ recipient, onStart }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-1 flex-col items-center justify-center text-center"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 16 }}
        className="relative"
      >
        {/* glowing gold wreath ring around the portrait */}
        <div
          aria-hidden="true"
          className="absolute inset-[-18px] rounded-full bg-[conic-gradient(from_0deg,#e0b955,#f3dc9a,#b3202e,#e0b955,#185640,#f3dc9a,#e0b955)] opacity-90 blur-[1px]"
        />
        <div aria-hidden="true" className="absolute inset-[-40px] rounded-full bg-gold/20 blur-2xl" />
        <Portrait
          recipient={recipient}
          className="relative h-[min(58vw,260px)] w-[min(58vw,260px)] rounded-full border-[6px] border-pine-900"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-berry px-4 py-1 text-sm font-bold text-gold-soft shadow-lg"
        >
          2026
        </span>
      </motion.div>

      <motion.h1
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="mt-12 font-display text-[clamp(2.4rem,10vw,4rem)] font-bold leading-[1.05]"
      >
        Merry Christmas,
        <br />
        <span className="text-gold-soft">{recipient.name}!</span>
      </motion.h1>
      <motion.p
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 max-w-md text-lg text-cream/85"
      >
        {recipient.welcome || 'A few little surprises, wrapped just for you.'}
        <br />
        <span className="font-hand text-2xl text-gold-soft">— from {sender.shortName || sender.name}</span>
      </motion.p>
      <motion.button
        type="button"
        onClick={onStart}
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55 }}
        whileTap={{ scale: 0.96 }}
        className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-berry px-8 text-xl font-bold text-cream shadow-[0_10px_30px_rgb(179_32_46/0.5)] ring-2 ring-gold/60 hover:bg-berry-dark"
      >
        <Gift size={24} aria-hidden="true" /> Open your surprise
      </motion.button>
    </motion.section>
  )
}

function Completion({ recipient }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0 }}
      role="status"
      className="mt-6 w-full max-w-xl overflow-hidden"
    >
      <div className="rounded-2xl border border-gold/50 bg-pine-800/80 px-6 py-5 text-center">
        <Sparkles className="mx-auto text-gold" aria-hidden="true" />
        <p className="mt-2 font-display text-2xl text-gold-soft">
          You’ve opened all your Christmas surprises
        </p>
        <p className="mt-1 text-cream/85">
          Thank you for being part of this year, {recipient.name}. Tap any gift to see it again.
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-cream/70">
          <RotateCcw size={14} aria-hidden="true" /> Your gifts stay here whenever you come back.
        </p>
      </div>
    </motion.div>
  )
}
