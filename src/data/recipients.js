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
  {
    slug: 'dare',
    name: 'Dare',
    secret: 'drey',
    photo: '/recipients/dare.jpg',
    photoPosition: '53% 25%',
    welcome: 'To the funniest person in our house — I miss you, bro.',
    message: `Dear Dare,

Merry Christmas, bro!

I have to be honest — I really miss you. The house is way too quiet without your jokes. Nobody else can turn an ordinary day into a comedy show the way you do.

And those sounds you make… you know the ones. I don't know how you do it, but every single time, I end up laughing so hard I can't breathe. Sometimes one just plays in my head and I start laughing out of nowhere.

Thank you for filling our home with so much laughter. Wherever you are this Christmas, I hope you're laughing as much as you make the rest of us laugh.

Can't wait to see you again — save your best jokes for me.`,
    frameCaption: 'The family comedian',
    wish: 'May 2027 be full of reasons to laugh, people who love you, and plenty of time back home with us.',
  },
  {
    slug: 'daniel',
    name: 'Daniel',
    aliases: ['dan', 'danny'],
    secret: 'd2',
    photo: '/recipients/daniel.jpg',
    photoPosition: 'center 55%',
    welcome: 'For the friend who always checks up on me.',
    message: `Dear Daniel,

Merry Christmas, my friend!

We've been friends for a long time now, and through all of it you've been one of the most consistent people in my life. You always check up on me — sometimes before I even realise I need someone to.

You've supported me with whatever you had, without holding back, and that kind of generosity means more than you know. And your advice? I've lost count of the times I didn't know what step to take next and you helped me see the way. A lot of the good decisions I've made have your voice behind them.

Thank you for being the friend who shows up, gives freely and always tells me the truth. I'm truly grateful for you.

Wishing you a peaceful, joyful Christmas — you deserve every good thing.`,
    frameCaption: 'A friend for life',
    wish: 'May 2027 return to you every kindness you’ve shown me — may your own path be clear, your steps be blessed, and your hands always full.',
  },
  {
    slug: 'titilayo',
    name: 'Titilayo',
    aliases: ['titi'],
    secret: 'manager',
    photo: '/recipients/titilayo.jpg',
    photoPosition: 'center 32%',
    welcome: 'For my one and only manager — thank you for not letting me quit.',
    message: `Dear Titilayo,

Merry Christmas!

You've been my one and only manager and assistant, but honestly, you've been so much more than that. You've supported every decision I've made — even the risky ones — and you never once made me feel alone in them.

There were days I wanted to give up on CodeRise Academy. Days it felt too hard and too slow. You didn't let me. You kept pushing, kept encouraging and kept believing, even when I couldn't. If CodeRise is still standing today, a big part of that is because of you.

Thank you for your patience, your hard work and your faith in me. I don't say it enough, but I see everything you do, and I'm deeply grateful.

I hope this Christmas gives you the rest and joy you so deserve.`,
    frameCaption: 'The manager who never let me give up',
    wish: 'May 2027 reward all your hard work and patience — may CodeRise grow beyond what we imagined, and may every good thing you’ve helped build come back to bless you.',
  },
  {
    slug: 'samuel',
    name: 'Samuel',
    aliases: ['samuel badewa', 'sam', 'sammy'],
    secret: 'big sam',
    photo: '/recipients/samuel.jpg',
    photoPosition: 'center 32%',
    welcome: 'For my one good junior brother — we made it.',
    message: `Dear Samuel,

Merry Christmas, little bro!

You're my one good junior brother, and I want you to know how much I value you. Your love for me has always been genuine — no pretence, no conditions — and that is something I never take for granted.

You've supported me and checked up on me more times than I can count. And I haven't forgotten where we're coming from. We suffered together, and we survived together. Those hard days could have broken us, but they made us closer instead.

Thank you for every bit of support, every call, every check-in, and for standing with me through it all. I'm proud of you, and I'm proud to be your brother.

Enjoy this Christmas, Big Sam — the best days are still ahead of us.`,
    frameCaption: 'My one good junior brother',
    wish: 'May 2027 be the year all our struggles turn into testimonies — may doors open for you, may you never lack, and may everything you touch prosper.',
  },
  {
    slug: 'frisic',
    name: 'Frisic',
    aliases: ['frisic jankavs', 'jankavs'],
    secret: 'mentor',
    photo: '/recipients/frisic.jpg',
    photoPosition: 'center 25%',
    welcome: 'For my mentor, my partner and one of my biggest blessings.',
    message: `Dear Frisic,

Merry Christmas!

I don't think words will ever fully capture what you mean to me, but I want to try.

You taught me to code. You've partnered with me on every project I've taken on, and you've stood beside me through all of it — the wins and the hard days. When I needed support, financially and otherwise, you were there without hesitation. And you've always believed in my dreams, sometimes even more than I did.

A mentor teaches you skills. You've done that, and so much more. You've shown me what it looks like to invest in someone and to keep showing up for them. So much of what I've built, and who I'm becoming, carries your fingerprints.

Thank you for standing by me. I'm truly happy and grateful to have you in my life.

Wishing you a warm, peaceful and joyful Christmas.`,
    frameCaption: 'My mentor, my partner, my blessing',
    wish: 'May 2027 bring back to you every good thing you’ve invested in others — success in all you do, good health, and the joy of watching the people you’ve lifted rise higher.',
  },
  {
    slug: 'elizabeth',
    name: 'Elizabeth',
    aliases: ['liz', 'eliza', 'beth'],
    secret: 'lizzy',
    photo: '/recipients/elizabeth.jpg',
    photoPosition: 'center 18%',
    welcome: 'To the love of my life — this one is all for you.',
    message: `My dearest Elizabeth,

Merry Christmas, my love.

Of all the gifts on this website, this one was the hardest to write — because there's no way to fit everything I feel for you into a few lines. But I'll try.

You make ordinary days feel special. Your smile is my favourite thing to see, and your voice is my favourite sound. When life gets heavy, being with you makes everything feel lighter, and when something good happens, you're the first person I want to tell.

I don't just love you — I truly love you. I love who you are, the way you care, the way you carry yourself, and the way you make me want to be a better man every single day.

Thank you for choosing me, for your patience and for your love. I don't take any of it for granted.

I'm so grateful I get to spend this Christmas loving you. Here's to many, many more together.`,
    frameCaption: 'My love, my favourite person',
    wish: 'May 2027 wrap you in love, peace and happiness — and may I get to spend every single day of it making you smile.',
  },
  {
    slug: 'ojasope',
    name: 'Ojasope',
    secret: 'sheyi',
    photo: '/recipients/ojasope.jpg',
    photoPosition: 'center 45%',
    welcome: 'For my lovely sister — wrapped with all my love.',
    message: `Dear Ojasope,

Merry Christmas, my lovely sister!

I don't say it often enough, so let me say it here where you can keep it: I'm so blessed to have you as my sister.

You bring a special kind of brightness wherever you go — that smile, that confidence, that way you make people feel at home around you. Growing up with you has given me some of my best memories, and having you in my life still makes everything better.

Thank you for your love, your prayers, your laughter and for always being family in the truest sense. Whatever happens, I want you to know your brother is always in your corner, cheering for you.

I hope this Christmas fills your heart with joy and reminds you how deeply loved you are.`,
    frameCaption: 'My lovely sister',
    wish: 'May 2027 bring you everything your heart is praying for — favour in every room you walk into, peace in your home, and joy that overflows.',
  },
  {
    slug: 'daddy-tiwa',
    name: 'Daddy Tiwa',
    aliases: ['tiwa', 'daddytiwa'],
    secret: 'emo',
    photo: '/recipients/daddy-tiwa.jpg',
    photoPosition: 'center 0%',
    welcome: 'For my big bro — I miss you more than you know.',
    message: `Dear Daddy Tiwa,

Merry Christmas, big bro!

First things first — I miss you. Truly. Distance has a way of reminding you who really matters, and you're right at the top of that list.

You've supported me in more ways than I can count. Whenever I've needed a push, a word of advice or a helping hand, you've been there for me without me ever having to beg. You carry the big brother role with so much grace and generosity, and I look up to you more than I usually admit.

Thank you for always looking out for me, for believing in me, and for being the kind of brother everyone wishes they had. I'm proud to call you mine.

Enjoy this Christmas to the fullest — and know that back home, your little brother is thinking of you and can't wait to see you again.`,
    frameCaption: 'My big bro, my support system',
    wish: 'May 2027 multiply everything you’ve given out — more success, more good health, more open doors, and plenty of moments together with family.',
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
