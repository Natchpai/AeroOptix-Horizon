/**
 * Writes the Showcase lighting: a small studio environment map in Radiance
 * HDR format (equirectangular, uncompressed RGBE), used by model-viewer as
 * `environment-image`. It has a soft sky, a key light, a fill, a rim light
 * from behind and a broad light from below, so the bottom side of the board
 * is lit when the viewer turns it over.
 *
 * Run `npm run env` after changing a light; it rewrites public/env/studio.hdr.
 */
import { mkdirSync, writeFileSync } from 'node:fs'

const W = 256
const H = 128

type RGB = [number, number, number]

/**
 * A round, soft-edged light. `az` is the azimuth in degrees around the
 * vertical axis (0 = the side the camera starts on, +Z), `el` the elevation
 * in degrees (90 = straight up, -90 = straight down), `size` the half-angle
 * of the bright core and `soft` the width of the fall-off, both in degrees.
 */
type Light = {
  name: string
  az: number
  el: number
  size: number
  soft: number
  power: number
  color: RGB
}

/* The camera starts at azimuth 30 deg, 35 deg above the board. */
const lights: Light[] = [
  // Main light, above and to the camera's left: shapes the parts.
  { name: 'key', az: -15, el: 55, size: 14, soft: 18, power: 3.2, color: [1, 0.97, 0.92] },
  // Fill on the camera's right, low, so shadows are not black.
  { name: 'fill', az: 95, el: 20, size: 22, soft: 25, power: 0.8, color: [0.88, 0.93, 1] },
  // Rim from behind: outlines the board edge and the part tops.
  { name: 'rim', az: 200, el: 30, size: 12, soft: 16, power: 2, color: [0.9, 0.95, 1] },
  // Bottom light: a broad soft light from below for the bottom side.
  { name: 'bottom', az: 0, el: -90, size: 35, soft: 30, power: 0.9, color: [0.9, 0.94, 1] },
  // A small second light below and behind, so the bottom is not flat.
  { name: 'bottom-rim', az: 180, el: -35, size: 12, soft: 16, power: 0.9, color: [0.9, 0.95, 1] },
]

const rad = (d: number) => (d * Math.PI) / 180

/** Unit vector for azimuth and elevation, in three.js axes (Y up). */
function dirOf(az: number, el: number): RGB {
  const c = Math.cos(rad(el))
  return [c * Math.sin(rad(az)), Math.sin(rad(el)), c * Math.cos(rad(az))]
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Dim background: a cool sky fading to a darker floor. */
function background(y: number): RGB {
  const sky: RGB = [0.16, 0.18, 0.21]
  const horizon: RGB = [0.11, 0.115, 0.125]
  const floor: RGB = [0.06, 0.065, 0.075]
  const [from, to, t] = y >= 0 ? [horizon, sky, y] : [horizon, floor, -y]
  return from.map((v, i) => v + (to[i] - v) * Math.sqrt(t)) as RGB
}

const lightDirs = lights.map((l) => ({ ...l, dir: dirOf(l.az, l.el) }))

/** Float RGB to one RGBE pixel (shared exponent). */
function rgbe([r, g, b]: RGB): number[] {
  const v = Math.max(r, g, b)
  if (v < 1e-32) return [0, 0, 0, 0]
  const e = Math.ceil(Math.log2(v) + 1e-9)
  const scale = 256 / 2 ** e
  const c = (x: number) => Math.min(255, Math.floor(x * scale))
  return [c(r), c(g), c(b), e + 128]
}

const pixels = Buffer.alloc(W * H * 4)
for (let row = 0; row < H; row++) {
  // Row 0 is the top of the image: straight up.
  const el = 90 - ((row + 0.5) / H) * 180
  for (let col = 0; col < W; col++) {
    // three.js equirect: u = atan2(z, x) / 2pi + 0.5.
    const phi = ((col + 0.5) / W - 0.5) * 2 * Math.PI
    const c = Math.cos(rad(el))
    const d: RGB = [c * Math.cos(phi), Math.sin(rad(el)), c * Math.sin(phi)]
    const px = background(d[1])
    for (const l of lightDirs) {
      const dot = d[0] * l.dir[0] + d[1] * l.dir[1] + d[2] * l.dir[2]
      const angle = (Math.acos(Math.min(1, dot)) * 180) / Math.PI
      const k = l.power * (1 - smooth(l.size, l.size + l.soft, angle))
      for (let i = 0; i < 3; i++) px[i] += k * l.color[i]
    }
    pixels.set(rgbe(px), (row * W + col) * 4)
  }
}

const header = `#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${H} +X ${W}\n`
const out = new URL('../public/env/', import.meta.url)
mkdirSync(out, { recursive: true })
writeFileSync(
  new URL('studio.hdr', out),
  Buffer.concat([Buffer.from(header, 'ascii'), pixels])
)
console.log(`public/env/studio.hdr: ${W} x ${H}, ${lights.length} lights`)
