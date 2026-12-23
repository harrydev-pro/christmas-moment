/**
 * ─────────────────────────────────────────────────────────────
 *  CHRISTMAS MOMENTS — RECIPIENT DATA
 *  This is the ONLY file you need to edit to add or change people.
 *  See README.md → "Add a recipient" for the step-by-step guide.
 * ─────────────────────────────────────────────────────────────
 *
 *  Real recipients. Add new people to the `recipients` list below.
 *
 *  ⚠ Privacy: this is a static website. Anyone can guess a link or
 *  read this file from the browser. Don't put anything sensitive here.
 */

/**
 * YOU — shown on the landing page everyone sees first, and as the
 * signature on every letter.
 *
 * name      → your full name
 * shortName → what friends call you (used in signatures)
 * photo     → put your picture in /public/ (e.g. public/me.jpg) and write '/me.jpg'.
 *             Until then (null) a gold initials badge is shown.
 * photoPosition → optional crop focus, e.g. 'center 25%' to keep your face in view
 * photoZoom → optional zoom towards photoPosition (1 = none, 1.5 = closer)
 * greeting  → your Christmas wish to everyone (line breaks are kept)
 */
export const sender = {
  name: 'Oladimeji Razaq Badewa',
  shortName: 'Skipper',
  photo: '/me.jpg',
  photoPosition: '49% 27%',
  photoZoom: 1.55, // optional: zoom in on the face (1 = no zoom)
  greeting: `Merry Christmas to my wonderful friends and family!

This year I wanted to give each of you something a little more personal — a few surprises wrapped just for you, to say thank you for the laughter, the love and the memories.

Find your name here and open your gifts. I hope they make you smile.`,
}

/*
 * One entry per person.
 *
 * Everyone gets the SAME link (your Vercel URL). They type their name on
 * the first screen and the site finds their gifts.
 *
 * slug          → unique id, lowercase, no spaces (also works as /gift/<slug>)
 * name          → how their name appears on the page; typing it finds them
 * aliases       → optional other names they might type: ['nana', 'grandma']
 * secret        → REQUIRED secret word they must type after their name, so
 *                 nobody else can open their gifts. Not case-sensitive.
 *                 Give each person their word privately (in person or DM).
 *                 Use a different word for everyone. A person with no secret
 *                 cannot open their gifts at all.
 * photo         → file in /public/recipients/ (e.g. '/recipients/sarah.jpg'), or null
 * photoPosition → optional focal point for cropping, CSS style: 'center 30%'
 * welcome       → optional short line under their name on the first screen
 * message       → Gift 1: your personal letter. Line breaks are kept.
 * frameCaption  → Gift 2: optional short line printed on their photo frame
 * wish          → Gift 3: OPTIONAL. Their own wish for 2027. Leave it out and
 *                 the snow globe picks one from the `wishes` list below.
 */
export const recipients = [
  {
    slug: 'mayowa',
    name: 'Mayowa',
    secret: 'thecodeboy',
    photo: '/recipients/mayowa.jpg',
    photoPosition: 'center 22%',
    welcome: 'Your student built this one just for you.',
    message: `Dear Mayowa,

Merry Christmas, my guy!

I don't think I've ever properly said this, so here it is: thank you. You were the one who sat me down and started teaching me frontend development — the HTML, the CSS, and all the "why won't this div centre?" moments. Every line of code I write today has a little bit of you in it, including this website.

But more than the coding, thank you for being the friend who always shows up. Whenever I've needed help, you've been there without me having to ask twice. Friends like that are rare, and I don't take you for granted.

I hope this Christmas gives you rest, good food and plenty of laughter. You deserve every good thing coming your way.`,
    frameCaption: 'The one who taught me to code',
    wish: 'May 2027 be your best year yet — every project ships on time, every bug is an easy one, and every door you knock on opens wide.',
  },
  {
    slug: 'tysmile',
    name: 'Tysmile',
    aliases: ['ty smile', 'aunty tayo', 'anty tayo', 'tayo'],
    secret: 'damola',
    photo: '/recipients/tysmile.jpg',
    photoPosition: 'center 38%',
    welcome: 'For the sister who never stops cheering for me.',
    message: `Dear Tysmile,

Merry Christmas, sis!

Every time life got hard, you were there. When I was in trouble, you never stopped to ask "why?" — you just asked "how can I help?" I don't think I've ever told you how much that means to me.

You've always made sure I succeed in everything I put my hands to. You push me, you check on me, and you believe in my dreams even on the days I'm not so sure about them myself. A big part of who I'm becoming is because you never stopped cheering for me.

Thank you for being my sister, my safety net and my biggest supporter. I'm so lucky to have you.

Have the merriest Christmas — you deserve all the love you keep giving everyone else.`,
    frameCaption: 'My sister, my biggest supporter',
    wish: 'May 2027 pour back into your life all the love and support you pour into everyone else — and may every one of your dreams come true, just like you’ve helped mine.',
  },
]

/**
 * Gift 3 — the snow globe's wishes for 2027.
 * Write these ONCE; you don't need one per person. Each person who has no
 * `wish` of their own gets one of these. It's picked from their slug, so
 * the same person always sees the same wish, and people spread across the list.
 * Add, remove or reword freely.
 */
export const wishes = [
  'May 2027 bring you peace that stays, joy that surprises you, and every door you’ve been knocking on.',
  'This year, may your plans work out, your worries shrink, and your table always be full of people you love.',
  'I wish you good health, steady progress, and at least one moment every day that makes you smile for no reason.',
  'May 2027 be the year your hard work finally shows — and may you be proud of how far you’ve come.',
  'I wish you new adventures, old friends, and the courage to say yes to the good things.',
  'May your home be warm, your heart be light, and your phone be full of good news this year.',
  'I wish you rest when you’re tired, strength when it’s hard, and a reason to celebrate every month.',
  'May God’s blessings find you in big ways and small ones all through 2027.',
  'This year, may every “someday” on your list become a “today”.',
  'I wish you a year of fewer worries, more laughter, and plenty of answered prayers.',
  'May 2027 surprise you in the best way — more open doors than closed ones.',
  'I wish you the kind of year you’ll look back on and say: that was a good one.',
]

/** The wish this recipient sees in their snow globe: their own, or a stable pick from `wishes`. */
export function wishFor(recipient) {
  if (recipient.wish) return recipient.wish
  let h = 0
  for (const ch of recipient.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return wishes[h % wishes.length]
}

/** Lowercase, strip accents, punctuation and extra spaces: "  Zoë-Ann " → "zoe ann". */
export function normalize(text = '') {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/** Look up a recipient by slug. Case-insensitive. */
export function findRecipient(slug = '') {
  const s = slug.toLowerCase().trim()
  return recipients.find((r) => r.slug === s) || null
}

/**
 * Find everyone whose name matches what a visitor typed.
 * Matches the full name, first name, slug or any alias.
 * Returns a list (more than one if two people share a first name).
 */
export function matchByName(typed = '') {
  const q = normalize(typed)
  if (!q) return []
  return recipients.filter((r) => {
    const full = normalize(r.name)
    const options = [full, full.split(' ')[0], normalize(r.slug), ...(r.aliases || []).map(normalize)]
    return options.includes(q)
  })
}

/** True only if the recipient has a secret word and the typed word matches it. */
export function checkSecret(recipient, typed = '') {
  if (!recipient.secret || !normalize(recipient.secret)) return false
  return normalize(typed) === normalize(recipient.secret)
}

// Warn the site owner (in the browser console during `npm run dev`) about setup mistakes.
if (import.meta.env.DEV) {
  const seen = new Map()
  for (const r of recipients) {
    if (!r.secret) console.warn(`[recipients.js] "${r.slug}" has no secret word — they can't open their gifts.`)
    const s = normalize(r.secret || '')
    if (s && seen.has(s)) console.warn(`[recipients.js] "${r.slug}" and "${seen.get(s)}" share the same secret word.`)
    if (s) seen.set(s, r.slug)
  }
}
