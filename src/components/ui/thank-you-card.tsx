"use client"

// Thank-you card shown after the contact form is sent.
// Adapted from the "fruit sticker footer": same hand-drawn script word, letter
// entrance and draggable, springy stickers — but with website-themed stickers
// (code, browser, rocket, pencil…) in Ekohra's colours, and two action buttons.
//   • Click the script word to change it.
//   • Drag a sticker to move it; tap it to swap its picture; double-click empty space to tidy up.

import {useCallback, useEffect, useMemo, useRef, useState} from "react"
import type {CSSProperties, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, ReactNode} from "react"

// #region script — a fat monoline script drawn as stroked centre-lines (baseline 0, x-height -100)
const SCRIPT_STROKE = 34
const SCRIPT_TOP = -230
const SCRIPT_BOTTOM = 125

const IN = "M0,-14C6,-20 "
const out = (w: number) => " " + (w - 7) + ",-7 " + w + ",-14"
const outFlat = (w: number) => " " + (w - 6) + ",-12 " + w + ",-14"
const bowl = (l: number, r: number) => {
  const m = (l + r) / 2
  return "C" + (m + 6) + ",-104 " + (l + 2) + ",-92 " + l + ",-52C" + (l - 1) + ",-18 " + (l + 12) + ",-3 " + (m - 2) + ",-3C" + (r - 8) + ",-3 " + (r + 2) + ",-30 " + (r + 2) + ",-62"
}
const over = (l: number, r: number) => IN + (l - 2) + ",-50 " + (l + 14) + ",-88C" + (l + 26) + ",-104 " + (r - 10) + ",-104 " + r + ",-94"
const down = (x: number, w: number) => "C" + (x - 1) + ",-60 " + (x - 4) + ",-24 " + (x - 2) + ",-12C" + x + ",-2 " + (x + 8) + ",-1 " + (x + 14) + ",-4C" + (w - 12) + ",-6" + out(w)
const stem = (x: number, top: number, w: number) => "M" + x + "," + top + down(x, w)
const arch = (x0: number, x1: number) => "C" + (x0 + 4) + ",-60 " + (x0 + 14) + ",-98 " + ((x0 + x1) / 2 + 2) + ",-98C" + (x1 + 6) + ",-98 " + (x1 + 4) + ",-70 " + (x1 + 1) + ",-44"
const loopUp = (x: number) => IN + (x + 18) + ",-40 " + (x + 38) + ",-108C" + (x + 52) + ",-152 " + (x + 48) + ",-200 " + (x + 26) + ",-198C" + (x + 4) + ",-196 " + (x - 2) + ",-150 " + x + ",-110"
const loopDown = (x: number, w: number) => "C" + x + ",-30 " + (x - 1) + ",30 " + (x - 6) + ",62C" + (x - 12) + ",94 " + (x - 42) + ",104 " + (x - 48) + ",82C" + (x - 54) + ",58 " + (x - 14) + ",8 " + (x + 12) + ",-6C" + (w - 12) + ",-12" + outFlat(w)
const entry = (x: number) => IN + (x - 4) + ",-50 " + x + ",-96"

const GLYPHS: Record<string, [number, string]> = {
  a: [100, over(18, 70) + bowl(16, 70) + stem(74, -98, 100)],
  b: [92, loopUp(16) + "C16,-60 15,-30 14,-8C24,-60 40,-98 58,-96C76,-94 76,-60 66,-30C58,-6 38,0 30,-12C40,-14 60,-14 74,-12C80,-12 86,-13 92,-14"],
  c: [80, IN + "16,-50 30,-82C42,-104 70,-104 66,-84C64,-76 58,-80 56,-84C50,-98 22,-96 16,-56C12,-24 26,-3 42,-3C58,-3" + out(80)],
  d: [100, over(18, 70) + bowl(16, 70) + stem(78, -192, 100)],
  e: [80, IN + "36,-40 52,-56C66,-72 66,-100 46,-100C24,-100 14,-74 14,-50C14,-20 28,-3 44,-3C58,-3" + out(80)],
  f: [74, loopUp(16) + "C16,-40 18,30 14,70C12,94 -6,96 -4,74C-2,50 30,-2 46,-8C62,-12" + outFlat(74)],
  g: [96, over(18, 70) + bowl(16, 70) + "M72,-98" + loopDown(72, 96)],
  h: [100, loopUp(16) + "C16,-60 15,-30 14,-2" + arch(14, 70) + down(71, 100)],
  i: [52, entry(26) + down(26, 52) + "M30,-146L30,-146"],
  j: [62, entry(26) + loopDown(26, 62) + "M32,-146L32,-146"],
  k: [96, loopUp(16) + "C16,-60 15,-30 14,-2C22,-56 40,-100 60,-98C80,-96 72,-56 30,-50C48,-44 56,-12 66,-6C72,-2 78,-3 84,-6C88,-8" + out(96)],
  l: [60, loopUp(16) + "C16,-60 14,-30 16,-14C18,-2 26,-1 32,-3C48,-6" + out(60)],
  m: [138, entry(18) + "C18,-60 16,-30 14,-2" + arch(14, 56) + "C56,-30 56,-14 56,-2" + arch(56, 108) + down(109, 138)],
  n: [102, entry(18) + "C18,-60 16,-30 14,-2" + arch(14, 72) + down(73, 102)],
  o: [92, IN + "16,-50 32,-88C30,-104 14,-84 14,-54C14,-22 28,-3 44,-3C62,-3 72,-30 70,-60C68,-90 52,-104 44,-94C38,-86 54,-74 66,-60C72,-52 80,-30 92,-14"],
  p: [96, entry(20) + "L14,92M14,-36C18,-60 28,-98 44,-98C76,-98 78,-60 68,-30C60,-6 40,0 30,-12C42,-14 62,-14 76,-13C82,-13 88,-13 96,-14"],
  q: [100, over(18, 70) + bowl(16, 70) + "M74,-98C73,-40 72,40 70,80C69,96 58,92 62,74C68,40 80,-6 100,-14"],
  r: [80, entry(18) + "C18,-60 16,-30 14,-2C20,-50 34,-90 50,-96C60,-100 64,-90 58,-82C54,-78 50,-82 52,-76C56,-50 56,-16 62,-8C66,-3" + out(80)],
  s: [76, IN + "20,-60 34,-100C40,-76 66,-54 58,-26C52,-2 22,0 10,-18C24,-6 50,-6 62,-10C66,-11" + out(76)],
  t: [72, IN + "20,-80 30,-170" + down(30, 72) + "M8,-104C24,-106 44,-108 62,-110"],
  u: [100, entry(18) + "C16,-60 12,-30 14,-16C16,-2 30,-2 42,-6C56,-12 66,-50 70,-96" + down(70, 100)],
  v: [84, entry(18) + "C18,-60 22,-10 38,-4C56,2 66,-40 64,-96C66,-60 70,-24 78,-18C80,-16 82,-15 84,-14"],
  w: [124, entry(18) + "C16,-60 14,-4 34,-4C50,-4 56,-50 58,-80C58,-50 62,-4 82,-4C98,-4 106,-50 104,-96C106,-60 110,-24 118,-18C120,-16 122,-15 124,-14"],
  x: [92, IN + "18,-60 28,-80C38,-100 54,-100 54,-80C54,-50 50,-20 60,-8C66,-2 72,-4 80,-8C84,-10" + out(92) + "M20,-10C38,-40 58,-74 78,-98"],
  y: [96, entry(18) + "C16,-60 12,-30 14,-16C16,-2 30,-2 42,-6C56,-12 66,-50 70,-96" + loopDown(70, 96)],
  z: [88, IN + "20,-60 36,-90C46,-104 70,-104 64,-80C58,-60 34,-34 18,-10C34,-30 64,-24 60,10C56,60 20,96 12,72C6,52 40,-6 70,-12C76,-13 82,-13 88,-14"],
  "!": [56, "M42,-194C38,-150 32,-96 28,-52M22,-8L22,-8"],
  "?": [72, "M10,-160C14,-196 66,-200 62,-160C60,-128 30,-112 30,-60M26,-8L26,-8"],
  ".": [36, "M16,-8L16,-8"],
  ",": [36, "M20,-8C18,10 12,22 4,30"],
  "'": [30, "M22,-192L16,-140"],
  " ": [44, ""],
}

type ScriptStroke = {d: string; len: number}
type ScriptGlyph = {ch: string; x: number; strokes: ScriptStroke[]; dots: [number, number][]}

const normalise = (word: string) => word.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[‘’]/g, "'").toLowerCase()

const pathLength = (d: string) => {
  const nums = (d.match(/-?\d*\.?\d+/g) || []).map(Number)
  const cmds = d.match(/[MLC]/g) || []
  let i = 0, x = 0, y = 0, len = 0
  for (const c of cmds) {
    if (c === "M") { x = nums[i++]; y = nums[i++] }
    else if (c === "L") { const nx = nums[i++], ny = nums[i++]; len += Math.hypot(nx - x, ny - y); x = nx; y = ny }
    else {
      const p = nums.slice(i, i + 6); i += 6
      let px = x, py = y
      for (let k = 1; k <= 16; k++) {
        const t = k / 16, u = 1 - t
        const qx = u * u * u * x + 3 * u * u * t * p[0] + 3 * u * t * t * p[2] + t * t * t * p[4]
        const qy = u * u * u * y + 3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t * p[5]
        len += Math.hypot(qx - px, qy - py); px = qx; py = qy
      }
      x = p[4]; y = p[5]
    }
  }
  return len
}

const layoutWord = (word: string) => {
  const glyphs: ScriptGlyph[] = []
  let x = 0
  for (const ch of normalise(word)) {
    const g = GLYPHS[ch] ?? GLYPHS[" "]
    const strokes: ScriptStroke[] = []
    const dots: [number, number][] = []
    for (const sub of g[1].split(/(?=M)/)) {
      if (!sub) continue
      const dot = sub.match(/^M(-?[\d.]+),(-?[\d.]+)L\1,\2$/)
      if (dot) dots.push([+dot[1], +dot[2]])
      else strokes.push({d: sub, len: pathLength(sub)})
    }
    glyphs.push({ch, x, strokes, dots})
    x += g[0]
  }
  return {glyphs, width: x}
}

const PEN_SPEED = 1700
const PEN_LIFT = 0.05
const timeWord = (glyphs: ScriptGlyph[]) => {
  let t = 0
  return {
    glyphs: glyphs.map((g) => {
      const strokes = g.strokes.map((s) => { const at = {...s, delay: t, dur: Math.max(0.08, s.len / PEN_SPEED)}; t += at.dur + PEN_LIFT; return at })
      const dots = g.dots.map((p) => { const at = {x: p[0], y: p[1], delay: t}; t += 0.08; return at })
      return {...g, strokes, dots}
    }),
    total: t,
  }
}

const clampOffset = (v: number, min: number, max: number) => (min > max ? (min + max) / 2 : Math.min(max, Math.max(min, v)))
const spring = (x: number, v: number, target: number, k: number, damp: number) => { const nv = (v + (target - x) * k) * damp; return [x + nv, nv] as const }
// #endregion

// ---- website-themed stickers ---------------------------------------------------

export type StickerIcon = "code" | "browser" | "rocket" | "pencil" | "phone" | "cursor" | "sparkle" | "heart"
const ICONS: StickerIcon[] = ["code", "browser", "rocket", "pencil", "phone", "cursor", "sparkle", "heart"]

// Sticker paper for each picture (Ekohra's lime, sage and friends).
const PAPER: Record<StickerIcon, string> = {
  code: "#d9f268",
  browser: "#bfe5c6",
  rocket: "#cdb8f2",
  pencil: "#ffb8a6",
  phone: "#f7cf45",
  cursor: "#a9d3f6",
  sparkle: "#fde7a6",
  heart: "#f6c9d8",
}
const NAMES: Record<StickerIcon, string> = {code: "Code", browser: "Browser", rocket: "Rocket", pencil: "Pencil", phone: "Phone", cursor: "Cursor", sparkle: "Sparkle", heart: "Heart"}

const INK = "#20271f"
const shine = (cx: number, cy: number, rx: number, ry: number, rot: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity={0.45} transform={"rotate(" + rot + " " + cx + " " + cy + ")"} />

const ART: Record<StickerIcon, ReactNode> = {
  code: (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-13,-19L-33,0L-13,19M13,-19L33,0L13,19" stroke={INK} strokeWidth={9} />
      <path d="M7,-27L-7,27" stroke="#456133" strokeWidth={8} />
    </g>
  ),
  browser: (
    <g strokeLinejoin="round">
      <rect x={-37} y={-29} width={74} height={58} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M-37,-15H37" stroke={INK} strokeWidth={4} />
      {[-28, -20, -12].map((x) => <circle key={x} cx={x} cy={-22} r={2.7} fill={INK} />)}
      <rect x={-29} y={-7} width={28} height={8} rx={2.5} fill="#456133" />
      <rect x={-29} y={5} width={38} height={5} rx={2.5} fill="#9fb48a" />
      <rect x={-29} y={14} width={30} height={5} rx={2.5} fill="#9fb48a" />
      <rect x={10} y={-7} width={19} height={26} rx={3} fill="#d9f268" stroke={INK} strokeWidth={2.5} />
    </g>
  ),
  rocket: (
    <g transform="rotate(38)" strokeLinejoin="round">
      <path d="M-7,21C-6,33 0,42 0,42C0,42 6,33 7,21Z" fill="#ffb02e" />
      <path d="M-12,4L-25,22L-11,20Z M12,4L25,22L11,20Z" fill="#e8553f" stroke={INK} strokeWidth={3.5} />
      <path d="M0,-40C15,-27 17,-4 12,20L-12,20C-17,-4 -15,-27 0,-40Z" fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cy={-11} r={7.5} fill="#a9d3f6" stroke={INK} strokeWidth={3.5} />
      {shine(-6, -26, 3, 6, 20)}
    </g>
  ),
  pencil: (
    <g transform="rotate(-42)" strokeLinejoin="round">
      <rect x={-8.5} y={-33} width={17} height={47} rx={2} fill="#f7cf45" stroke={INK} strokeWidth={3.5} />
      <path d="M-2.5,-30V11" stroke="#d9a514" strokeWidth={3} />
      <path d="M-8.5,14L0,33L8.5,14Z" fill="#f3dfb8" stroke={INK} strokeWidth={3.5} />
      <path d="M-3.2,26L0,33L3.2,26Z" fill={INK} />
      <rect x={-8.5} y={-42} width={17} height={10} rx={3} fill="#ff8f70" stroke={INK} strokeWidth={3.5} />
    </g>
  ),
  phone: (
    <g transform="rotate(8)" strokeLinejoin="round">
      <rect x={-21} y={-37} width={42} height={74} rx={9} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M-6,-29H6" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <rect x={-13} y={-19} width={26} height={16} rx={3} fill="#456133" />
      <rect x={-13} y={1} width={26} height={5} rx={2.5} fill="#9fb48a" />
      <rect x={-13} y={10} width={18} height={5} rx={2.5} fill="#9fb48a" />
      <circle cy={27} r={3} fill={INK} />
    </g>
  ),
  cursor: (
    <g transform="translate(-2,-2)">
      <path d="M-15,-27L-15,22L-2,10L8,31L17,27L7,6L23,6Z" fill="#fff" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    </g>
  ),
  sparkle: (
    <g>
      <path d="M-4,-34C-2,-12 4,-6 24,-4C4,-2 -2,4 -4,26C-6,4 -12,-2 -32,-4C-12,-6 -6,-12 -4,-34Z" fill={INK} />
      <path d="M22,10C23,19 25,21 33,22C25,23 23,25 22,34C21,25 19,23 11,22C19,21 21,19 22,10Z" fill="#456133" />
    </g>
  ),
  heart: (
    <g>
      <path d="M0,32C-10,24 -38,6 -38,-12C-38,-26 -26,-34 -15,-34C-7,-34 -2,-29 0,-24C2,-29 7,-34 15,-34C26,-34 38,-26 38,-12C38,6 10,24 0,32Z" fill="#e8333d" />
      <path d="M38,-12C38,6 10,24 0,32C12,20 28,4 30,-12C31,-22 26,-30 20,-33C30,-32 38,-24 38,-12Z" fill="#c51f2d" />
      {shine(-22, -18, 7, 4, -35)}
    </g>
  ),
}

// ---- types ---------------------------------------------------------------------

export type StickerSpec = {
  icon: StickerIcon
  /** Where the sticker's centre sits, in % of the headline block. */
  x: number
  y: number
  /** Diameter as a fraction of the headline's font size. */
  size?: number
  rotate?: number
  color?: string
  shape?: "disc" | "oval"
  behind?: boolean
}

export interface ThankYouCardProps {
  headline?: string
  /** Click the script word to cycle these. Letters a–z, ! ? . , ' and spaces. */
  words?: string[]
  lines?: string[]
  stickers?: StickerSpec[]
  accent?: string
  ink?: string
  muted?: string
  /** Buttons/links shown under the message. */
  children?: ReactNode
  className?: string
}

const DEFAULT_STICKERS: StickerSpec[] = [
  {icon: "code", x: 10, y: -78, size: 1.55, rotate: -8},
  {icon: "rocket", x: 88, y: -86, size: 1.35, rotate: 8},
  {icon: "pencil", x: 8, y: 150, size: 1.2, rotate: -10},
  {icon: "browser", x: 90, y: 148, size: 1.1, rotate: 6, shape: "oval"},
]

// ---- styles --------------------------------------------------------------------

const EASE_OUT = "cubic-bezier(.2,.9,.3,1)"
const EASE_BOUNCE = "cubic-bezier(.3,1.6,.5,1)"

const CSS =
  ".tyc{position:relative;isolation:isolate;container-type:inline-size;display:flex;flex-direction:column;width:100%;overflow:hidden;overflow:clip;color:var(--tyc-ink);-webkit-tap-highlight-color:transparent}" +
  ":where(.tyc) *{box-sizing:border-box}" +
  ".tyc-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".tyc-stage{display:flex;align-items:center;justify-content:center;padding:clamp(6rem,22cqw,9rem) 4cqw clamp(6rem,20cqw,8rem)}" +
  ".tyc-cluster{position:relative;display:flex;flex-direction:column;align-items:center;font-size:min(9.6cqw,4.2rem);line-height:1}" +
  ".tyc-head{position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;row-gap:.5em;margin:0;font:600 1em/1 'DM Sans',sans-serif;letter-spacing:-.05em;white-space:nowrap}" +
  ".tyc-line{display:inline-block}" +
  ".tyc-ch{display:inline-block;transition:translate .45s " + EASE_BOUNCE + ",rotate .45s " + EASE_BOUNCE + "}" +
  ".tyc-ch:hover{translate:0 -.07em;rotate:-4deg}" +
  ".tyc-script{position:relative;display:inline-block;height:1em;margin:0 0 0 .08em;padding:0;border:0;background:none!important;box-shadow:none!important;min-height:0!important;transition:width .7s " + EASE_OUT + ";cursor:pointer;letter-spacing:0;border-radius:.12em;-webkit-user-select:none;user-select:none;color:inherit}" +
  ".tyc-script:focus-visible{outline:.025em solid var(--tyc-accent);outline-offset:.06em}" +
  ".tyc-script svg{position:absolute;overflow:visible;max-width:none;pointer-events:none;transform-origin:20% 70%}" +
  ".tyc-g{transform-box:fill-box;transform-origin:50% 100%}" +
  ".tyc-script:hover .tyc-g{animation:tyc-wig .7s ease both;animation-delay:calc(var(--gi) * 55ms)}" +
  ".tyc-p{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:0}" +
  ".tyc-m .tyc-p{stroke:var(--tyc-accent)}.tyc-s .tyc-p{stroke:var(--tyc-shade)}.tyc-h .tyc-p{stroke:#fff;stroke-opacity:.2}" +
  ".tyc-m .tyc-dot{fill:var(--tyc-accent)}.tyc-s .tyc-dot{fill:var(--tyc-shade)}.tyc-h .tyc-dot{fill:#fff;fill-opacity:.2}" +
  ".tyc-dot{transform-box:fill-box;transform-origin:center}" +
  ".tyc-sub{position:relative;z-index:2;margin:.55em 0 0;font:500 max(.22em,.95rem)/1.45 'DM Sans',sans-serif;letter-spacing:-.01em;text-align:center;color:var(--tyc-ink)}" +
  ".tyc-sub span{display:block}.tyc-sub span+span{color:var(--tyc-muted);font-weight:400}" +
  // stickers: outer (pointer + spring) > in (entrance) > bob (idle) > body (paper)
  ".tyc-stk{position:absolute;left:var(--x);top:var(--y);z-index:3;width:var(--w);height:var(--h);margin:calc(var(--h) / -2) 0 0 calc(var(--w) / -2);touch-action:none;will-change:transform}" +
  ".tyc-stk.is-behind{z-index:1}.tyc-stk.is-top{z-index:4}" +
  ".tyc-stk-in,.tyc-stk-bob{width:100%;height:100%}" +
  ".tyc-stk-bob{animation:tyc-bob 6s ease-in-out infinite;animation-delay:var(--bd)}" +
  ".tyc-stk.is-drag .tyc-stk-bob{animation-play-state:paused}" +
  ".tyc .tyc-stk-body{position:relative;display:block;width:100%;height:100%;min-height:0!important;padding:0!important;border:0!important;border-radius:50%!important;overflow:hidden;background:var(--c)!important;rotate:var(--r);cursor:grab;transition:background-color .2s;box-shadow:inset 0 0 0 .028em rgba(255,255,255,.5),inset 0 -.045em .08em rgba(0,0,0,.08),0 calc(.018em + var(--lift,0) * .14em) calc(.035em + var(--lift,0) * .2em) rgba(30,36,18,calc(.2 + var(--lift,0) * .08))!important}" +
  ".tyc-stk.is-drag .tyc-stk-body{cursor:grabbing}" +
  ".tyc-stk-body::after{content:\"\";position:absolute;inset:-30%;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.5) 49%,transparent 60%);transform:translateX(-75%);transition:transform .9s " + EASE_OUT + ";pointer-events:none}" +
  ".tyc-stk-body:hover::after,.tyc-stk-body:focus-visible::after,.tyc-stk.is-drag .tyc-stk-body::after{transform:translateX(75%)}" +
  ".tyc-stk-body:focus-visible{outline:.025em solid var(--tyc-ink);outline-offset:.05em}" +
  ".tyc-art{position:absolute;left:50%;top:50%;width:var(--f);height:var(--f);margin:calc(var(--f) / -2) 0 0 calc(var(--f) / -2);max-width:none;overflow:visible;pointer-events:none}" +
  ".tyc-actions{position:relative;z-index:2;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;padding:0 4cqw 8px}" +
  // entrance
  ".tyc:not([data-in]) .tyc-ch,.tyc:not([data-in]) .tyc-p,.tyc:not([data-in]) .tyc-dot,.tyc:not([data-in]) .tyc-stk-in,.tyc:not([data-in]) .tyc-sub span,.tyc:not([data-in]) .tyc-rise{opacity:0}" +
  ".tyc[data-in] .tyc-ch{animation:tyc-rise .9s " + EASE_OUT + " both;animation-delay:calc(var(--i) * 38ms)}" +
  ".tyc[data-in] .tyc-p{animation:tyc-draw var(--dur) cubic-bezier(.45,.05,.4,1) both;animation-delay:calc(var(--base) + var(--d))}" +
  ".tyc[data-in] .tyc-dot{animation:tyc-dot .45s " + EASE_BOUNCE + " both;animation-delay:calc(var(--base) + var(--d))}" +
  ".tyc[data-in] .tyc-script svg{animation:tyc-pop .6s " + EASE_BOUNCE + " both;animation-delay:calc(var(--base) + var(--total))}" +
  ".tyc-script[data-out] .tyc-p{animation:tyc-erase .34s cubic-bezier(.55,0,.8,.2) both;animation-delay:calc(var(--d) * .18)}" +
  ".tyc-script[data-out] .tyc-dot{animation:tyc-undot .25s ease-in both}" +
  ".tyc[data-in] .tyc-stk-in{animation:tyc-slap .75s " + EASE_OUT + " both;animation-delay:var(--sd)}" +
  ".tyc[data-in] .tyc-sub span{animation:tyc-up .8s " + EASE_OUT + " both;animation-delay:calc(1.05s + var(--i) * 110ms)}" +
  ".tyc[data-in] .tyc-rise{animation:tyc-up .8s " + EASE_OUT + " both;animation-delay:1.45s}" +
  "@keyframes tyc-rise{from{opacity:0;transform:translateY(.55em) rotate(9deg);filter:blur(.04em)}55%{opacity:1}to{opacity:1;transform:none;filter:none}}" +
  "@keyframes tyc-draw{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}to{stroke-dashoffset:0;opacity:1}}" +
  "@keyframes tyc-erase{from{stroke-dashoffset:0}to{stroke-dashoffset:-1}}" +
  "@keyframes tyc-dot{from{transform:scale(0)}to{transform:none}}" +
  "@keyframes tyc-undot{to{transform:scale(0)}}" +
  "@keyframes tyc-pop{0%,100%{transform:none}35%{transform:scale(1.05,.93)}65%{transform:scale(.98,1.03)}}" +
  "@keyframes tyc-wig{0%,100%{transform:none}30%{transform:translateY(-14px) rotate(-5deg)}60%{transform:translateY(3px) rotate(2deg)}}" +
  "@keyframes tyc-slap{0%{opacity:0;transform:translateY(-.5em) scale(1.75) rotate(var(--spin))}45%{opacity:1}60%{transform:scale(.9) rotate(0deg)}80%{transform:scale(1.04)}100%{opacity:1;transform:none}}" +
  "@keyframes tyc-bob{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-.035em) rotate(1.6deg)}}" +
  "@keyframes tyc-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}" +
  "@container (max-width: 420px){.tyc-stage{padding:38cqw 3cqw 36cqw}}" +
  "@media (prefers-reduced-motion: reduce){.tyc *,.tyc *::after{animation:none !important;transition:none !important}}"

// ---- component -------------------------------------------------------------------

type Motion = {ox: number; oy: number; x: number; y: number; vx: number; vy: number; tilt: number; lift: number; liftT: number; drag: boolean; moved: boolean; sx: number; sy: number; ox0: number; oy0: number; min: [number, number]; max: [number, number]}

const SCRIPT_UNIT = 0.0052
const SCRIPT_PAD_L = 70
const SCRIPT_PAD_R = 90
const fmt = (n: number) => +n.toFixed(4) + "em"

export default function ThankYouCard({
  headline = "Thank you,",
  words = ["sincerely.", "truly."],
  lines = ["Your response has been submitted.", "We’ll get back to you within a day."],
  stickers = DEFAULT_STICKERS,
  accent = "#5f7f3a",
  ink = "#20271f",
  muted = "#5c6d51",
  children,
  className = "",
}: ThankYouCardProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const clusterRef = useRef<HTMLDivElement>(null)
  const stickerEls = useRef<(HTMLDivElement | null)[]>([])
  const bodyEls = useRef<(HTMLButtonElement | null)[]>([])

  const list = words.length ? words : ["thanks!"]
  const [inView, setInView] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const [erasing, setErasing] = useState(false)
  const [redraw, setRedraw] = useState(false)
  const [icons, setIcons] = useState<StickerIcon[]>(() => stickers.map((s) => s.icon))
  const [topSticker, setTopSticker] = useState(-1)
  const [dragging, setDragging] = useState(-1)

  const word = list[wordIndex % list.length]
  const script = useMemo(() => { const laid = layoutWord(word); return {...timeWord(laid.glyphs), width: laid.width} }, [word])

  const anim = useRef({raf: 0, reduced: false, px: 0, py: 0, tpx: 0, tpy: 0, s: [] as Motion[]})
  if (anim.current.s.length !== stickers.length) {
    anim.current.s = stickers.map((_, i) => anim.current.s[i] ?? {ox: 0, oy: 0, x: 0, y: 0, vx: 0, vy: 0, tilt: 0, lift: 0, liftT: 0, drag: false, moved: false, sx: 0, sy: 0, ox0: 0, oy0: 0, min: [-1, -1], max: [1, 1]})
  }

  const step = useCallback(() => {
    const a = anim.current
    const cluster = clusterRef.current
    if (!cluster) return
    const W = cluster.offsetWidth || 1
    let busy = false
    if (!a.reduced) {
      a.px += (a.tpx - a.px) * 0.07
      a.py += (a.tpy - a.py) * 0.07
      if (Math.abs(a.tpx - a.px) > 0.001 || Math.abs(a.tpy - a.py) > 0.001) busy = true
    }
    a.s.forEach((s, i) => {
      const el = stickerEls.current[i]
      if (!el) return
      const depth = 0.6 + ((i * 37) % 10) / 12
      const tx = s.ox * W + (s.drag ? 0 : a.px * 10 * depth)
      const ty = s.oy * W + (s.drag ? 0 : a.py * 7 * depth)
      if (a.reduced) { s.x = tx; s.y = ty; s.vx = s.vy = 0; s.tilt = 0; s.lift = s.liftT }
      else {
        const k = s.drag ? 0.42 : 0.16
        const damp = s.drag ? 0.55 : 0.66
        ;[s.x, s.vx] = spring(s.x, s.vx, tx, k, damp)
        ;[s.y, s.vy] = spring(s.y, s.vy, ty, k, damp)
        const tiltT = Math.max(-16, Math.min(16, s.vx * 1.1))
        s.tilt += (tiltT - s.tilt) * 0.2
        s.lift += (s.liftT - s.lift) * 0.2
        if (Math.abs(tx - s.x) > 0.05 || Math.abs(ty - s.y) > 0.05 || Math.abs(s.vx) > 0.02 || Math.abs(s.vy) > 0.02 || Math.abs(s.tilt) > 0.02 || Math.abs(s.liftT - s.lift) > 0.002) busy = true
      }
      el.style.transform = "translate3d(" + s.x.toFixed(2) + "px," + s.y.toFixed(2) + "px,0) rotate(" + s.tilt.toFixed(2) + "deg) scale(" + (1 + s.lift * 0.08).toFixed(4) + ")"
      el.style.setProperty("--lift", s.lift.toFixed(3))
    })
    a.raf = busy ? requestAnimationFrame(step) : 0
  }, [])

  const kick = useCallback(() => { if (!anim.current.raf) anim.current.raf = requestAnimationFrame(step) }, [step])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const a = anim.current
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    a.reduced = mq.matches
    const onMq = () => { a.reduced = mq.matches; kick() }
    mq.addEventListener("change", onMq)
    let io: IntersectionObserver | undefined
    if (a.reduced || typeof IntersectionObserver === "undefined") setInView(true)
    else {
      io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setInView(true); io?.disconnect() } }, {threshold: 0.25})
      io.observe(root)
    }
    const ro = new ResizeObserver(() => kick())
    if (clusterRef.current) ro.observe(clusterRef.current)
    return () => { mq.removeEventListener("change", onMq); io?.disconnect(); ro.disconnect(); cancelAnimationFrame(a.raf); a.raf = 0 }
  }, [kick])

  const eraseTimer = useRef(0)
  useEffect(() => () => clearTimeout(eraseTimer.current), [])

  const nextWord = () => {
    if (erasing) return
    const n = (wordIndex + 1) % list.length
    const go = () => { setWordIndex(n); setErasing(false); setRedraw(true) }
    if (anim.current.reduced || !inView) go()
    else { setErasing(true); eraseTimer.current = window.setTimeout(go, 420) }
  }

  // ---- stickers ----
  const swap = (i: number) => {
    const current = icons[i]
    let next = current
    for (let k = 1; k <= ICONS.length; k++) {
      const f = ICONS[(ICONS.indexOf(current) + k) % ICONS.length]
      if (!icons.includes(f)) { next = f; break }
    }
    const apply = () => setIcons((f) => f.map((x, j) => (j === i ? next : x)))
    const body = bodyEls.current[i]
    if (anim.current.reduced || !body?.animate) return apply()
    const half = body.animate([{transform: "perspective(30em) rotateY(0deg)"}, {transform: "perspective(30em) rotateY(90deg) scale(1.06)"}], {duration: 170, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards"})
    half.onfinish = () => {
      apply()
      half.cancel()
      body.animate([{transform: "perspective(30em) rotateY(-90deg) scale(1.06)"}, {transform: "perspective(30em) rotateY(14deg)", offset: 0.65}, {transform: "perspective(30em) rotateY(0deg)"}], {duration: 480, easing: "cubic-bezier(.2,.8,.3,1)"})
    }
  }
  const slap = (i: number) => {
    const body = bodyEls.current[i]
    if (anim.current.reduced || !body?.animate) return
    body.animate([{transform: "scale(1)"}, {transform: "scale(.9,.86)", offset: 0.3}, {transform: "scale(1.04)", offset: 0.65}, {transform: "scale(1)"}], {duration: 460, easing: "cubic-bezier(.3,.7,.4,1)"})
  }
  const bounds = (i: number) => {
    const root = rootRef.current, cluster = clusterRef.current, s = anim.current.s[i]
    if (!root || !cluster) return
    const r = root.getBoundingClientRect(), c = cluster.getBoundingClientRect(), W = c.width || 1, spec = stickers[i]
    const hx = c.left + (spec.x / 100) * c.width, hy = c.top + (spec.y / 100) * c.height, pad = 24
    s.min = [(r.left + pad - hx) / W, (r.top + pad - hy) / W]
    s.max = [(r.right - pad - hx) / W, (r.bottom - pad - hy) / W]
  }
  const onStickerDown = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    if (e.button !== 0) return
    const s = anim.current.s[i]
    e.currentTarget.setPointerCapture?.(e.pointerId)
    bounds(i)
    s.drag = true; s.moved = false; s.sx = e.clientX; s.sy = e.clientY; s.ox0 = s.ox; s.oy0 = s.oy; s.liftT = 1
    setTopSticker(i); setDragging(i); kick()
  }
  const onStickerMove = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    const s = anim.current.s[i]
    if (!s.drag) return
    const W = clusterRef.current?.offsetWidth || 1
    const dx = e.clientX - s.sx, dy = e.clientY - s.sy
    if (!s.moved && Math.hypot(dx, dy) > 5) s.moved = true
    if (!s.moved) return
    s.ox = clampOffset(s.ox0 + dx / W, s.min[0], s.max[0])
    s.oy = clampOffset(s.oy0 + dy / W, s.min[1], s.max[1])
    kick()
  }
  const onStickerUp = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    const s = anim.current.s[i]
    if (!s.drag) return
    s.drag = false; s.liftT = 0; setDragging(-1)
    if (e.type === "pointerup") { if (s.moved) slap(i); else swap(i) }
    kick()
  }
  const onStickerClick = (e: ReactMouseEvent<HTMLButtonElement>, i: number) => { if (e.detail === 0) swap(i) }
  const onStickerKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.shiftKey ? 0.05 : 0.015
    const move: Record<string, [number, number]> = {ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d]}
    const m = move[e.key]
    if (!m) return
    e.preventDefault()
    const s = anim.current.s[i]
    bounds(i)
    s.ox = clampOffset(s.ox + m[0], s.min[0], s.max[0])
    s.oy = clampOffset(s.oy + m[1], s.min[1], s.max[1])
    setTopSticker(i); kick()
  }
  const noSelect = (e: ReactMouseEvent<HTMLDivElement>) => { if (e.detail > 1 && !(e.target as HTMLElement).closest("button,a")) e.preventDefault() }
  const tidy = (e: ReactMouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button,a")) return
    anim.current.s.forEach((s) => { s.ox = 0; s.oy = 0 })
    kick()
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    anim.current.tpx = ((e.clientX - r.left) / r.width) * 2 - 1
    anim.current.tpy = ((e.clientY - r.top) / r.height) * 2 - 1
    kick()
  }
  const onPointerLeave = () => { anim.current.tpx = 0; anim.current.tpy = 0; kick() }

  // ---- render ----
  const rootStyle = {"--tyc-accent": accent, "--tyc-shade": "color-mix(in oklab, " + accent + " 62%, #0f1a08)", "--tyc-ink": ink, "--tyc-muted": muted} as CSSProperties
  const slotW = script.width * SCRIPT_UNIT
  const vbW = script.width + SCRIPT_PAD_L + SCRIPT_PAD_R
  const vbH = SCRIPT_BOTTOM - SCRIPT_TOP
  const svgStyle = {left: fmt(-SCRIPT_PAD_L * SCRIPT_UNIT), top: fmt(0.8 + SCRIPT_TOP * SCRIPT_UNIT), width: fmt(vbW * SCRIPT_UNIT), height: fmt(vbH * SCRIPT_UNIT)} as CSSProperties

  const layer = (kind: "s" | "m" | "h") => {
    const off = kind === "s" ? "translate(6,8)" : kind === "h" ? "translate(-5,-6)" : ""
    const w = kind === "h" ? 7 : SCRIPT_STROKE
    return (
      <g className={"tyc-" + kind} transform={off}>
        {script.glyphs.map((g, gi) => (
          <g key={gi} transform={"translate(" + g.x + ",0)"}>
            <g className="tyc-g" style={{"--gi": gi} as CSSProperties}>
              {g.strokes.map((s, si) => <path key={si} className="tyc-p" d={s.d} pathLength={1} strokeWidth={w} style={{"--d": (s.delay + (kind === "s" ? 0.06 : kind === "h" ? 0.1 : 0)).toFixed(3) + "s", "--dur": s.dur.toFixed(3) + "s"} as CSSProperties} />)}
              {g.dots.map((p, di) => <circle key={"d" + di} className="tyc-dot" cx={p.x} cy={p.y} r={kind === "h" ? 4 : SCRIPT_STROKE / 2} style={{"--d": p.delay.toFixed(3) + "s"} as CSSProperties} />)}
            </g>
          </g>
        ))}
      </g>
    )
  }

  let ci = 0
  const chars = [...headline].map((ch, i) => <span key={i} className="tyc-ch" style={{"--i": ch === " " ? ci : ci++} as CSSProperties}>{ch === " " ? "\u00a0" : ch}</span>)

  const sticker = (spec: StickerSpec, i: number) => {
    const icon = icons[i] ?? spec.icon
    const h = spec.size ?? 0.8
    const w = spec.shape === "oval" ? h * 1.3 : h
    const paper = icon === spec.icon && spec.color ? spec.color : PAPER[icon]
    const cls = "tyc-stk" + (spec.behind && topSticker !== i ? " is-behind" : "") + (topSticker === i ? " is-top" : "") + (dragging === i ? " is-drag" : "")
    return (
      <div key={i} ref={(el) => { stickerEls.current[i] = el }} className={cls} style={{"--x": spec.x + "%", "--y": spec.y + "%", "--w": w + "em", "--h": h + "em"} as CSSProperties}>
        <div className="tyc-stk-in" style={{"--sd": (0.7 + i * 0.13).toFixed(2) + "s", "--spin": (i % 2 ? 24 : -24) + "deg"} as CSSProperties}>
          <div className="tyc-stk-bob" style={{"--bd": -i * 1.7 + "s"} as CSSProperties}>
            <button
              type="button"
              data-no-liquid-metal
              ref={(el) => { bodyEls.current[i] = el }}
              className="tyc-stk-body"
              style={{"--c": paper, "--r": (spec.rotate ?? 0) + "deg", "--f": h * 0.82 + "em"} as CSSProperties}
              aria-label={NAMES[icon] + " sticker. Press Enter to swap it, arrow keys to move it."}
              onPointerDown={(e) => onStickerDown(e, i)}
              onPointerMove={(e) => onStickerMove(e, i)}
              onPointerUp={(e) => onStickerUp(e, i)}
              onPointerCancel={(e) => onStickerUp(e, i)}
              onClick={(e) => onStickerClick(e, i)}
              onKeyDown={(e) => onStickerKey(e, i)}
            >
              <svg className="tyc-art" viewBox="-50 -50 100 100" aria-hidden="true">{ART[icon]}</svg>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div ref={rootRef} className={("tyc " + className).trim()} style={rootStyle} data-in={inView ? "" : undefined} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} role="status">
      <style>{CSS}</style>
      <div className="tyc-stage" onMouseDown={noSelect} onDoubleClick={tidy}>
        <div ref={clusterRef} className="tyc-cluster">
          {stickers.map((s, i) => (s.behind ? sticker(s, i) : null))}
          <h2 className="tyc-head">
            <span className="tyc-sr">{headline + " " + word + " " + lines.join(" ")}</span>
            <span className="tyc-line" aria-hidden="true">{chars}</span>
            <button type="button" data-no-liquid-metal className="tyc-script" style={{width: fmt(slotW)}} data-out={erasing ? "" : undefined} onClick={nextWord} aria-label={"Change the handwritten word (now: " + word + ")"}>
              <svg key={wordIndex} viewBox={-SCRIPT_PAD_L + " " + SCRIPT_TOP + " " + vbW + " " + vbH} style={{...svgStyle, "--base": redraw ? "0s" : "0.45s", "--total": script.total.toFixed(3) + "s"} as CSSProperties} aria-hidden="true">
                <g transform="rotate(-6 0 0) skewX(-10)">{layer("s")}{layer("m")}{layer("h")}</g>
              </svg>
            </button>
          </h2>
          <p className="tyc-sub" aria-hidden="true">{lines.map((l, i) => <span key={i} style={{"--i": i} as CSSProperties}>{l}</span>)}</p>
          {stickers.map((s, i) => (s.behind ? null : sticker(s, i)))}
        </div>
      </div>
      {children && <div className="tyc-actions tyc-rise">{children}</div>}
    </div>
  )
}
