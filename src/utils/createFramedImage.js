import { initials } from '../components/Portrait.jsx'

const W = 1080
const H = 1350

const C = {
  pine950: '#061d15',
  pine900: '#0b2e22',
  pine700: '#185640',
  gold: '#e0b955',
  goldSoft: '#f3dc9a',
  berry: '#b3202e',
  cream: '#fbf4e4',
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null)
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

/** Parse a CSS object-position like "center 30%" into 0..1 focal values. */
function focal(position = 'center') {
  const map = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 }
  const parts = position.trim().split(/\s+/)
  const val = (p) => (p in map ? map[p] : p?.endsWith('%') ? parseFloat(p) / 100 : 0.5)
  return { fx: val(parts[0]), fy: val(parts[1] ?? 'center') }
}

/** Draw img into the box like CSS object-fit: cover — cropped, never stretched. */
function drawCover(ctx, img, x, y, w, h, position, zoom = 1) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  const scale = Math.max(w / iw, h / ih) * Math.max(1, zoom)
  const sw = w / scale
  const sh = h / scale
  const { fx, fy } = focal(position)
  const sx = (iw - sw) * fx
  const sy = (ih - sh) * fy
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function holly(ctx, x, y, s, flip = 1) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s * flip, s)
  const leaf = (rot) => {
    ctx.save()
    ctx.rotate(rot)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.bezierCurveTo(20, -18, 50, -18, 78, -4)
    ctx.bezierCurveTo(70, 4, 72, 10, 78, 14)
    ctx.bezierCurveTo(50, 22, 20, 18, 0, 0)
    ctx.fillStyle = '#1f7a52'
    ctx.fill()
    ctx.strokeStyle = '#0f4a31'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.restore()
  }
  leaf(-0.35)
  leaf(0.55)
  ;[
    [4, 4],
    [18, -6],
    [16, 14],
  ].forEach(([bx, by]) => {
    ctx.beginPath()
    ctx.arc(bx, by, 10, 0, Math.PI * 2)
    ctx.fillStyle = C.berry
    ctx.fill()
    ctx.beginPath()
    ctx.arc(bx - 3, by - 3, 3, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255,255,255,.55)'
    ctx.fill()
  })
  ctx.restore()
}

function fitText(ctx, text, maxWidth, size, family, weight = '700') {
  let s = size
  do {
    ctx.font = `${weight} ${s}px ${family}`
    s -= 2
  } while (ctx.measureText(text).width > maxWidth && s > 20)
}

/**
 * Render the recipient's festive photo frame to a canvas.
 * Returns the canvas (call .toBlob to save it).
 */
export async function createFramedImage(recipient) {
  // Make sure the web fonts are ready before we draw text with them.
  try {
    await Promise.all([
      document.fonts.load('700 80px Fraunces'),
      document.fonts.load('700 60px Caveat'),
      document.fonts.load('600 30px "Nunito Sans"'),
    ])
  } catch {
    /* fall back to system fonts */
  }

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Background — deep pine with a warm glow at the top
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, C.pine950)
  bg.addColorStop(1, C.pine700)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 120, 700)
  glow.addColorStop(0, 'rgba(224,185,85,.28)')
  glow.addColorStop(1, 'rgba(224,185,85,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  // Snow dots (deterministic so every download looks the same)
  let seed = 7
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  for (let i = 0; i < 140; i++) {
    ctx.beginPath()
    ctx.arc(rnd() * W, rnd() * H, 1.5 + rnd() * 3.5, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255,255,255,${0.15 + rnd() * 0.45})`
    ctx.fill()
  }

  // Double gold border
  ctx.strokeStyle = C.gold
  ctx.lineWidth = 6
  roundRect(ctx, 34, 34, W - 68, H - 68, 34)
  ctx.stroke()
  ctx.lineWidth = 2
  roundRect(ctx, 52, 52, W - 104, H - 104, 24)
  ctx.stroke()

  // Photo window
  const px = 150
  const py = 150
  const pw = W - 300
  const ph = 780
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,.45)'
  ctx.shadowBlur = 40
  ctx.shadowOffsetY = 16
  roundRect(ctx, px - 18, py - 18, pw + 36, ph + 36, 30)
  ctx.fillStyle = C.cream
  ctx.fill()
  ctx.restore()

  ctx.save()
  roundRect(ctx, px, py, pw, ph, 18)
  ctx.clip()
  const img = await loadImage(recipient.photo)
  if (img) {
    drawCover(ctx, img, px, py, pw, ph, recipient.photoPosition, recipient.photoZoom)
  } else {
    const g = ctx.createRadialGradient(W / 2, py + ph * 0.4, 20, W / 2, py + ph * 0.4, ph)
    g.addColorStop(0, '#1f6b4f')
    g.addColorStop(1, C.pine900)
    ctx.fillStyle = g
    ctx.fillRect(px, py, pw, ph)
    ctx.fillStyle = C.goldSoft
    ctx.font = '700 220px Fraunces, Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(initials(recipient.name), W / 2, py + ph / 2)
  }
  ctx.restore()

  // Holly on the photo corners
  holly(ctx, px - 6, py + 10, 1.25, 1)
  holly(ctx, px + pw + 6, py + ph - 10, 1.25, -1)

  // Text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = C.goldSoft
  fitText(ctx, 'Merry Christmas 2026', W - 220, 78, 'Fraunces, Georgia, serif')
  ctx.fillText('Merry Christmas 2026', W / 2, py + ph + 130)

  ctx.fillStyle = C.cream
  fitText(ctx, recipient.name, W - 260, 76, 'Caveat, cursive')
  ctx.fillText(recipient.name, W / 2, py + ph + 215)

  if (recipient.frameCaption) {
    ctx.fillStyle = 'rgba(251,244,228,.8)'
    fitText(ctx, recipient.frameCaption, W - 260, 34, '"Nunito Sans", sans-serif', '600')
    ctx.fillText(recipient.frameCaption, W / 2, py + ph + 275)
  }

  return canvas
}

/** Render and trigger a PNG download. Resolves when the file has been handed to the browser. */
export async function downloadFramedImage(recipient) {
  const canvas = await createFramedImage(recipient)
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'))
  if (!blob) throw new Error('Could not create image')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `merry-christmas-${recipient.slug}.png`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
