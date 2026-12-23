# Christmas Moments 🎄

A personalised Christmas gift website for friends and family. **Everyone gets the same link.** The landing page shows your photo in a Christmas wreath and your greeting to everyone. Each visitor then:

1. types **their name**,
2. types **their secret word** (which you give them privately),
3. lands in **their own gift room** with three wrapped boxes.

| Gift | Label | What's inside |
| --- | --- | --- |
| 1 | *A message for you* | Your personal letter, which unfolds on warm paper |
| 2 | *A frame to keep* | Their photo in a festive "Merry Christmas 2026" frame, which they can download |
| 3 | *A wish for 2027* | A snow globe they shake to reveal your wish for their new year |

Each gift opens separately and is marked **Opened** once seen. When all three are open, a "You've opened all your Christmas surprises" message appears, and every gift can still be opened again.

It runs entirely in the browser. There is no backend, database or login.

---

## Making sure the right person opens the right gifts

- **A name alone opens nothing.** Every person must also type their own secret word. Without it, nothing personal (photo, letter, wish) is shown.
- **One person per device.** The first person to unlock on a phone or computer "owns" that device. After that, the device only opens their gifts. If someone types another name, or edits the address bar to `/gift/someone-else`, they see *"This device has already opened Sarah's gifts, so it can't open anyone else's."*
- **Guessing is slowed down.** After 5 wrong secret words, that device has to wait 10 minutes.
- **No list of names.** The landing page never shows who has gifts.

> Be honest with yourself about the limits. There's no server, so these rules live in each visitor's browser. They stop curious family members, not a determined techie. Someone could clear their browser data to reset the device lock, or read the site's code to find the words. Keep messages warm, not secret. **Don't put anything sensitive in them.**

---

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```powershell
cd "$HOME\Desktop\christmas-moments"
npm install
npm run dev
```

Open http://localhost:5173, type a recipient's name, then their secret word from `src/data/recipients.js`. A name that isn't on the list shows "No gifts under that name yet".

Because of the one-person-per-device rule, use a **private/incognito window** for each test person. Alternatively, clear the site's data in DevTools → Application → Local storage.

Build for production with `npm run build`. The output goes to `dist/`. Check the build with `npm run preview`.

---

## Your landing page

Everything about you is at the top of **`src/data/recipients.js`**, in `sender`:

```js
export const sender = {
  name: 'Oladimeji Razaq Badewa',   // full name, shown on the landing page
  shortName: 'Skipper',              // used to sign letters and wishes
  photo: '/me.jpg',                 // your picture, in public/me.jpg
  photoPosition: '49% 27%',         // where your face is in the photo (x% y%)
  photoZoom: 1.55,                  // zoom towards your face inside the wreath
  greeting: `Merry Christmas to my wonderful friends and family! …`,
}
```

To change your photo, replace `public/me.jpg` with a new picture of the same name. If the new face sits somewhere else in the picture, adjust `photoPosition` and `photoZoom`.

## Gift 3: wishes for 2027 (write once)

You don't have to write a third thing for every person. At the bottom of `src/data/recipients.js` there is a `wishes` list of New Year wishes and blessings. Each person shakes their snow globe and gets one of them:

- The same person always gets the same wish, every visit and on every device.
- Wishes are spread across people, so most people get different ones. If you have more people than wishes, some will share one. Add more wishes to the list to avoid that.
- Want something special for one person? Give them their own `wish: '…'` and it replaces the list for them.

## Add a recipient (the only file you edit)

All recipient content also lives in **`src/data/recipients.js`**. No component needs to change.

1. **Add their photo** to `public/recipients/`, e.g. `public/recipients/amara.jpg`.
   - A portrait (taller than wide) works best. The photo is cropped to fit and never stretched.
   - Keep it under about 1 MB. A 1000 px wide JPG is plenty.
2. **Add an entry** to the `recipients` list:

   ```js
   {
     slug: 'amara',                       // unique id: lowercase, no spaces
     name: 'Amara',                       // what they type, and what the page shows
     aliases: ['mara', 'amy'],            // optional: other names they might type
     secret: 'sunflower',                 // REQUIRED: tell them this privately
     photo: '/recipients/amara.jpg',      // or null for the initials badge
     photoPosition: 'center 30%',         // optional: keeps their face in the crop
     welcome: 'Something warm for you.',  // optional line on their welcome screen
     message: `Dear Amara,

   Your letter goes here. Line breaks are kept.`,
     frameCaption: 'Best cousin ever',    // optional, printed on the photo frame
     wish: 'May 2027 …',                  // optional: leave out to use the shared list
   },
   ```

3. Save, then test it at http://localhost:5173 in a private window.
4. **Rebuild and redeploy** (see below).
5. Send everyone **the same link**, e.g. `https://christmas-moments.vercel.app`, and send each person their secret word **separately and privately**.

**Tips**

- Give everyone a **different** secret word. Something only they would know works well, like a pet's name or a shared joke. While `npm run dev` is running, the browser console warns you if a word is missing or used twice.
- Matching ignores capital letters, accents and extra spaces. "SARAH", "sarah " and "Sarah" all work.
- If two people share a first name (two Johns), add both. The site asks "Which one are you?", and their different secret words keep them apart.
- If a photo is missing or its path is wrong, a gold initials badge is shown instead of a broken image.

---

## Deploy on Vercel

The site is a single-page app. `vercel.json` already makes every address serve `index.html`.

1. Push the project to GitHub.
2. In https://vercel.com/new, import the repo. Vercel detects Vite. The defaults are build `npm run build` and output `dist`.
3. Deploy. Every later push to the main branch redeploys automatically.

**To change content later:** edit `recipients.js` or swap photos, then push. Vercel rebuilds within a minute.

(Netlify also works: `public/_redirects` is included. Build with `npm run build` and publish `dist`.)

## Sharing on WhatsApp

Paste the one link into your family group. The page has a title and description, so the link preview reads "Christmas Moments 🎁 — Someone wrapped three Christmas surprises just for you." Then message each person their secret word privately.

## Accessibility

- Everything works with the keyboard: Tab, Enter or Space, and Escape to close a gift.
- Opened gifts show a ✓ **Opened** badge and different button text, so the state never depends on colour alone.
- With *Reduce motion* turned on in the operating system, snow and lights stop, confetti is skipped and gifts open instantly.

## Project structure

```
christmas-moments/
├─ index.html                 page shell, fonts, link-preview text
├─ public/
│  ├─ me.jpg                  your photo for the landing page
│  ├─ recipients/             recipient photos, named after their slug
│  ├─ _redirects              Netlify SPA routing
│  └─ favicon.svg
├─ vercel.json                Vercel SPA routing
└─ src/
   ├─ data/recipients.js      ← you + every recipient: the only file to edit
   ├─ pages/
   │  ├─ Home.jsx             landing page: your wreath + greeting + "Find your gifts"
   │  ├─ RecipientPage.jsx    access check → welcome → gift room → completion
   │  └─ NotFound.jsx         unknown addresses
   ├─ components/
   │  ├─ Wreath.jsx           pine wreath framing your photo
   │  ├─ SecretGate.jsx       secret-word check
   │  ├─ GiftBox.jsx          wrapped box + shake/lid/glow animation
   │  ├─ GiftReveal.jsx       accessible full-screen reveal panel
   │  ├─ MessageGift.jsx      Gift 1
   │  ├─ PhotoFrame.jsx       Gift 2 (preview + download)
   │  ├─ WishGift.jsx         Gift 3 (snow globe + wish)
   │  ├─ Portrait.jsx         photo with initials fallback
   │  └─ Confetti.jsx, Snowfall.jsx, FairyLights.jsx
   └─ utils/
      ├─ access.js            one-person-per-device + wrong-guess pause
      ├─ createFramedImage.js canvas renderer for the downloadable frame
      └─ useOpenedGifts.js    remembers which gifts were opened
```
