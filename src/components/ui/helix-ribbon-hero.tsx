"use client"

import * as React from "react"
import portraitAsset from "../../../images/madhav.jpeg"

export type HelixProject = {
  src: string
  title: string
  href?: string
}

export interface HelixRibbonHeroProps {
  height?: string
  screens?: number
  greeting?: string
  name?: string
  portrait?: string
  portraitAlt?: string
  projects?: HelixProject[]
  brand?: string
  links?: { label: string; href: string }[]
  cta?: { label: string; href: string }
  count?: string
  bio?: string
  scrollHint?: string
  background?: string
  foreground?: string
  autoPlay?: boolean
  fontHref?: string | null
  className?: string
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"

const artworkPalettes = [
  ["#202a24", "#c4f36b"],
  ["#252431", "#b8a7ff"],
  ["#1d2a35", "#79d7ff"],
  ["#30231f", "#ffb17a"],
  ["#242d2b", "#8ce0bb"],
  ["#2e252c", "#ff9fc9"],
]

function placeholderArtwork(index: number) {
  const [background, accent] = artworkPalettes[index % artworkPalettes.length]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480"><rect width="720" height="480" fill="${background}"/><path d="M-50 390 260 40l180 210 135-150 235 270" fill="none" stroke="${accent}" stroke-opacity=".62" stroke-width="2"/><circle cx="${160 + index * 64}" cy="${145 + index * 28}" r="${62 + index * 5}" fill="none" stroke="${accent}" stroke-opacity=".28" stroke-width="2"/><path d="M0 400h720M0 420h720" stroke="${accent}" stroke-opacity=".15"/><text x="42" y="445" fill="${accent}" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">PROJECT ${String(index + 1).padStart(2, "0")} · IN PROGRESS</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const DEFAULT_PROJECTS: HelixProject[] = Array.from({ length: 6 }, (_, index) => ({
  src: placeholderArtwork(index),
  title: `Project ${String(index + 1).padStart(2, "0")} · Coming soon`,
}))

const DEFAULT_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value)
export const seg = (progress: number, start: number, end: number) =>
  clamp01((progress - start) / (end - start))
export const easeInOut = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2
export const easeOut = (value: number) => 1 - Math.pow(1 - value, 3)
export const easeSine = (value: number) => 0.5 - 0.5 * Math.cos(Math.PI * value)

export const PHASE = {
  bio: [0, 0.06],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
}

export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

export function headline(progress: number) {
  const eased = easeInOut(seg(progress, PHASE.split[0], PHASE.split[1]))
  return { l1: eased, l2: -eased, gone: eased >= 1 }
}

export function helix(progress: number) {
  const t = seg(progress, PHASE.helix[0], PHASE.helix[1])
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
}

export function gridCard(progress: number, index: number) {
  const start = PHASE.grid[0] + index * PHASE.gridStagger
  return easeOut(seg(progress, start, start + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(progress: number) {
  return easeInOut(seg(progress, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }

export function autoProgress(milliseconds: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const time = ((milliseconds % cycle) + cycle) % cycle
  if (time < AUTO.play) return easeSine(time / AUTO.play)
  if (time < AUTO.play + AUTO.hold) return 1
  if (time < AUTO.play + AUTO.hold + AUTO.rewind) {
    return 1 - easeSine((time - AUTO.play - AUTO.hold) / AUTO.rewind)
  }
  return 0
}

const CSS = `
.hrh-root{position:relative;width:100%;isolation:isolate}
.hrh-root img{max-width:none;display:block}
.hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.2vw,32px);font-family:'Inter Tight',ui-sans-serif,system-ui,sans-serif}
.hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}
.hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
.hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}
.hrh-line{position:absolute;left:0;top:0;white-space:nowrap;font-family:Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;line-height:1;letter-spacing:-.005em;text-transform:uppercase}
.hrh-ch{display:inline-block}
.hrh-port{position:absolute;left:0;top:0;overflow:hidden;background:#1c1c1c}
.hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}
.hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}
.hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}
.hrh-port img{width:100%;height:100%;object-fit:cover}
.hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}
.hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g)*.7);padding-bottom:calc(var(--hrh-g)*.7);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1}
.hrh-nav a{color:inherit;text-decoration:none}
.hrh-nav a:hover{opacity:.7}
.hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.7em;white-space:nowrap}
.hrh-links span{opacity:.75}
.hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--hrh-g)}
.hrh-bio{margin:0;max-width:24em;font-size:clamp(14px,1.3vw,19px);font-weight:600;line-height:1.22;letter-spacing:-.01em}
.hrh-hint{font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap}
.hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap}
.hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}
.hrh-card{position:absolute;left:0;top:0;opacity:0;color:inherit;text-decoration:none}
a.hrh-card{cursor:pointer}
a.hrh-card:hover .hrh-cap{color:#c4f36b}
a.hrh-card:hover .hrh-card-img{outline:1px solid rgba(196,243,107,.55)}
.hrh-card-img{position:relative;overflow:hidden;background:#202a24}
.hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
.hrh-cap{display:flex;justify-content:space-between;gap:12px;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1}
@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}
@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}
@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:719px){.hrh-links{display:none}.hrh-foot{gap:16px}.hrh-bio{max-width:19em}.hrh-hint{font-size:10px}}
@media(prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}
`

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function storyHeight(height: string, screens: number) {
  const match = /^(\d+(?:\.\d+)?)(px|svh|lvh|dvh|vh|rem|em|vw)$/.exec(height.trim())
  if (!match || !Number.isFinite(screens) || screens < 0) {
    throw new Error("HelixRibbonHero needs a definite height and a non-negative screen count.")
  }
  return `${Number(match[1]) * (screens + 1)}${match[2]}`
}

type HeroStyle = React.CSSProperties & {
  "--hrh-bg": string
  "--hrh-fg": string
}

export default function HelixRibbonHero({
  height = "100svh",
  screens = 5,
  greeting = "Hey, I'm",
  name = "Madhav Sharma",
  portrait = portraitAsset,
  portraitAlt = "Portrait of Madhav Sharma",
  projects = DEFAULT_PROJECTS,
  brand = "Madhav Sharma",
  links = DEFAULT_LINKS,
  cta = { label: "Say hello", href: "mailto:madhavsharma28812@gmail.com" },
  count = "( 6 projects coming soon )",
  bio = "Computer science student learning by building useful software, solving problems, and sharing the journey.",
  scrollHint = "Scroll to explore",
  background = "#101412",
  foreground = "#f1f3eb",
  autoPlay = false,
  fontHref = FONT_HREF,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef<HTMLElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const viewRef = React.useRef<HTMLDivElement>(null)
  const groupRef = React.useRef<HTMLDivElement>(null)
  const screwRef = React.useRef<HTMLDivElement>(null)
  const l1Ref = React.useRef<HTMLDivElement>(null)
  const l2Ref = React.useRef<HTMLDivElement>(null)
  const portRef = React.useRef<HTMLDivElement>(null)
  const countRef = React.useRef<HTMLDivElement>(null)
  const footRef = React.useRef<HTMLDivElement>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  // The closing grid lands where the end of the ribbon exits the stage.
  const ribbon = projects.slice(0, 12).reverse()
  const tiles = projects.slice(0, 6)
  const [ready, setReady] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    setReduced(prefersReducedMotion())
    let live = true
    const go = () => {
      if (live) setReady(true)
    }
    const fonts = document.fonts
    const timeout = window.setTimeout(go, 2500)
    Promise.all([fonts.load("400 100px Anton"), fonts.load("700 13px 'Inter Tight'")]).then(go, go)
    return () => {
      live = false
      window.clearTimeout(timeout)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (!ready || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !countEl || !foot || !grid) {
      return
    }

    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLElement[]
    const n = ribbon.length
    const S = HELIX.slices
    const layoutState = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      l1x: 0,
      l2x: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    }

    const px = (value: number) => `${value.toFixed(2)}px`
    let current = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)
    let visible = true
    let raf = 0
    let auto = false
    let autoStart = -1
    let last = performance.now()
    const start = last
    const intro = 1400

    const draw = (force?: boolean) => {
      const progress = current
      const { W, H } = layoutState
      if (!W) return
      const calm = reduced

      const heading = headline(progress)
      const out = calm ? 1 - seg(progress, PHASE.calmOut[0], PHASE.calmOut[1]) : 1
      const shift = W * 0.95
      const z = layoutState.zHead
      const scale = layoutState.persp / (layoutState.persp - z)
      const setHead = (element: HTMLElement, dx: number) => {
        const x = Number(element.dataset.x) + dx / scale
        const y = Number(element.dataset.y)
        element.style.transform = `translate3d(${px(x)},${px(y)},${px(z)})`
        element.style.opacity = calm ? String(out) : heading.gone ? "0" : "1"
      }
      setHead(l1, calm ? 0 : heading.l1 * shift)
      setHead(port, calm ? 0 : heading.l1 * shift)
      setHead(l2, calm ? 0 : heading.l2 * shift)
      const bioProgress = calm ? 1 - out : seg(progress, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioProgress)
      foot.style.transform = `translateY(${px(bioProgress * 40)})`
      const countProgress = calm ? 1 - out : seg(progress, PHASE.split[0], PHASE.split[0] + 0.08)
      countEl.style.opacity = String(1 - countProgress)
      countEl.style.transform = `translateX(${px(-countProgress * 30)})`

      const helixState = helix(progress)
      if (calm || helixState.t <= 0 || helixState.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (layoutState.pitch * ((n - 1) * layoutState.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + layoutState.ch * 1.6
        const rise = reach - helixState.rise * 2 * reach
        const phi = helixState.spin
        const screwY = -(layoutState.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform = `translate3d(${px(-W * 0.04)},${px(rise - centre)},${px(-layoutState.R)}) rotateZ(${HELIX.tiltZ}deg) rotateX(${HELIX.tiltX}deg)`
        screw.style.transform = `rotateY(${((phi * 180) / Math.PI).toFixed(3)}deg) translateY(${px(screwY)})`
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const angle = i * layoutState.dTheta + (j + 0.5) * (layoutState.dTheta / S) + phi
          const facing = k % 2 ? -Math.cos(angle) : Math.cos(angle)
          if (facing < -0.05) continue
          const brightness = 0.66 + 0.34 * Math.max(0, facing)
          if (force || Math.abs(brightness - shade[k]) > 0.015) {
            shade[k] = brightness
            slices[k].style.filter = `brightness(${brightness.toFixed(3)})`
          }
        }
      }

      const scrollProgress = gridScroll(progress)
      const available = H - layoutState.top - layoutState.g
      const landingY = H * 0.4
      const endY =
        layoutState.gridH <= available
          ? layoutState.top + (available - layoutState.gridH) / 2
          : H - layoutState.g - layoutState.gridH
      const baseY = landingY + (endY - landingY) * scrollProgress
      for (let i = 0; i < cards.length; i++) {
        const element = cards[i]
        const slot = layoutState.slot[i]
        const t = calm ? seg(progress, PHASE.calmIn[0], PHASE.calmIn[1]) : gridCard(progress, i)
        if (t <= 0) {
          element.style.opacity = "0"
          element.style.pointerEvents = "none"
          continue
        }
        element.style.pointerEvents = t > 0.5 && element.tagName === "A" ? "auto" : "none"
        const image = element.firstElementChild as HTMLElement
        const caption = element.lastElementChild as HTMLElement
        if (calm) {
          element.style.opacity = String(t)
          element.style.transform = `translate(${px(slot.x)},${px(baseY + slot.y)})`
          image.style.width = px(layoutState.tw)
          image.style.height = px(layoutState.th)
          caption.style.opacity = "1"
          continue
        }
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const width = layoutState.tw * grow
        const height = layoutState.th * grow
        const row = Math.floor(i / layoutState.cols)
        const col = i % layoutState.cols
        const startX = slot.x - (width - layoutState.tw) / 2
        const startY = baseY + slot.y
        let fromX = startX
        let fromY = startY
        if (row > 0) fromY = H + height * 0.1
        else if (col === 0) fromX = -width * 1.05
        else if (col === layoutState.cols - 1) fromX = W + width * 0.05
        else fromY = -height * 1.05
        const x = startX + (fromX - startX) * k
        const y = startY + (fromY - startY) * k
        image.style.width = px(width)
        image.style.height = px(height)
        element.style.width = px(width)
        element.style.opacity = String(Math.min(1, t * 3))
        image.style.filter = k > 0.01 ? `blur(${(k * 7).toFixed(2)}px)` : ""
        element.style.transform = `translate(${px(x)},${px(y)}) perspective(${px(layoutState.persp)}) rotateX(${(k * 16).toFixed(2)}deg)`
        caption.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      layoutState.W = W
      layoutState.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      layoutState.g = g

      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      layoutState.cw = U * 0.4
      layoutState.ch = layoutState.cw / 1.5
      layoutState.dTheta = (Math.PI * 2) / HELIX.perTurn
      layoutState.R = layoutState.cw / layoutState.dTheta
      layoutState.pitch = layoutState.ch * HELIX.pitch
      layoutState.persp = U * 1.05
      view.style.perspective = px(layoutState.persp)
      const sliceWidth = 2 * layoutState.R * Math.sin(layoutState.dTheta / S / 2)
      const dy = (layoutState.pitch * (layoutState.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sliceWidth) * 180) / Math.PI
      // Alternating mirrored faces keep each image readable as the ribbon turns.
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const angle = i * layoutState.dTheta + (j + 0.5) * (layoutState.dTheta / S)
        const y = -(layoutState.pitch * angle) / (Math.PI * 2)
        const element = slices[k]
        element.style.width = px(sliceWidth + 2)
        element.style.height = px(layoutState.ch)
        element.style.backgroundSize = `${px(sliceWidth * S)} ${px(layoutState.ch)}`
        element.style.backgroundPosition = `${px(1 - (back ? S - 1 - j : j) * sliceWidth)} 0px`
        element.style.transform =
          `rotateY(${((angle * 180) / Math.PI).toFixed(3)}deg) translate3d(${px(-sliceWidth / 2 - 1)},${px(y - layoutState.ch / 2 + dy / 2)},${px(layoutState.R)}) skewY(${(-skew).toFixed(3)}deg)` +
          (back ? ` translateX(${px(sliceWidth + 2)}) rotateY(180deg)` : "")
      }

      layoutState.zHead = -layoutState.R * 0.45
      const scale = layoutState.persp / (layoutState.persp - layoutState.zHead)
      l1.style.fontSize = "100px"
      l2.style.fontSize = "100px"
      const w1 = l1.offsetWidth
      const w2 = l2.offsetWidth
      const cap = 0.86
      const baseline = 0.925
      const lead = l1.querySelector<HTMLElement>("[data-lead]")
      const firstWordWidth = lead ? lead.offsetWidth / 100 : 0.5
      const portraitWidth = cap * 0.8
      const gap = 0.06
      const lineGap = cap * 0.1
      const blockWidth = Math.max(w1 / 100 + gap + portraitWidth, firstWordWidth + w2 / 100)
      const blockHeight = cap * 2 + lineGap
      const fontSize = Math.min(
        ((mobile ? 0.9 : 0.8) * W) / blockWidth,
        ((mobile ? 0.36 : 0.47) * H) / blockHeight,
      )
      const capHeight = cap * fontSize
      const left = -(blockWidth * fontSize) / 2 + (mobile ? 0 : W * 0.015)
      const topY = H * (mobile ? -0.08 : -0.06) - (blockHeight * fontSize) / 2
      const place = (element: HTMLElement, x: number, capTop: number) => {
        element.style.fontSize = px(fontSize / scale)
        element.dataset.x = String(x / scale)
        element.dataset.y = String((capTop - baseline * fontSize + capHeight) / scale)
      }
      place(l1, left, topY)
      place(l2, left + firstWordWidth * fontSize, topY + capHeight + lineGap * fontSize)
      port.style.width = px((portraitWidth * fontSize) / scale)
      port.style.height = px(capHeight / scale)
      port.dataset.x = String((left + (w1 / 100 + gap) * fontSize) / scale)
      port.dataset.y = String(topY / scale)
      const countHeight = countEl.offsetHeight
      const baselineTwo = topY + capHeight * 2 + lineGap * fontSize
      if (mobile) {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baselineTwo + 22)
      } else {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baselineTwo + countHeight + 14)
      }

      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 0.9)
      const gy = mobile ? 22 : Math.round(g * 1.2)
      const nav = stage.querySelector<HTMLElement>(".hrh-nav")
      if (!nav) return
      const navHeight = nav.offsetHeight
      layoutState.cols = cols
      layoutState.tw = (W - 2 * g - (cols - 1) * gx) / cols
      layoutState.th = layoutState.tw / 1.5
      const captionRow = 22
      const rows = Math.ceil(tiles.length / cols)
      layoutState.gridH = rows * (layoutState.th + captionRow) + (rows - 1) * gy
      layoutState.top = navHeight + (mobile ? 12 : g * 0.6)
      layoutState.slot = tiles.map((_, i) => ({
        x: g + (i % cols) * (layoutState.tw + gx),
        y: Math.floor(i / cols) * (layoutState.th + captionRow + gy),
      }))
      cards.forEach((card) => {
        const image = card.firstElementChild as HTMLElement
        image.style.width = px(layoutState.tw)
        image.style.height = px(layoutState.th)
        card.style.width = px(layoutState.tw)
      })
      draw(true)
    }

    const target = () => {
      const rect = root.getBoundingClientRect()
      // Progress follows the root only while the sticky stage is pinned.
      const run = rect.height - stage.offsetHeight
      return run > 0 ? clamp01(-rect.top / run) : 0
    }

    auto = autoPlay && !reduced && target() < 0.002
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > intro) {
          if (autoStart < 0) autoStart = now
          goal = autoProgress(now - autoStart)
        } else goal = 0
      } else goal = target()
      if (reduced) current = goal
      else {
        const smoothing = 1 - Math.exp(-dt / (auto ? 40 : 110))
        current += (goal - current) * smoothing
        if (Math.abs(goal - current) < 0.00005) current = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    observer.observe(root)
    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target()) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const resizeObserver = new ResizeObserver(layout)
    resizeObserver.observe(stage)
    layout()
    current = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      observer.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [ready, reduced, autoPlay, greeting, name, ribbon.length, tiles.length])

  const letters = (text: string, delay: number) =>
    Array.from(text).map((character, index) => (
      <span key={index} className="hrh-ch" style={{ animationDelay: `${delay + index * 0.045}s` }}>
        {character === " " ? <span style={{ display: "inline-block", width: "0.12em" }} /> : character}
      </span>
    ))
  const firstWord = greeting.split(" ")[0]
  const restWords = greeting.slice(firstWord.length)
  const rootStyle: HeroStyle = {
    height: storyHeight(height, screens),
    "--hrh-bg": background,
    "--hrh-fg": foreground,
  }

  return (
    <section
      ref={rootRef}
      id="home"
      className={`hrh-root${className ? ` ${className}` : ""}`}
      style={rootStyle}
      aria-label={`${greeting} ${name}`}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1 ref={l1Ref} className="hrh-line" style={{ margin: 0 }} aria-label={`${greeting} ${name}`}>
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(`${firstWord} `, 0.08)}
              </span>
              {letters(restWords.trimStart(), 0.08 + (firstWord.length + 1) * 0.045)}
            </h1>
            <div ref={portRef} className="hrh-port">
              <img src={portrait} alt={portraitAlt} width={480} height={600} draggable={false} />
            </div>
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.3)}
            </div>
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((project, index) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, sliceIndex) => (
                    <div
                      key={`${index}-${sliceIndex}`}
                      className="hrh-slice"
                      style={{ backgroundImage: `url(${JSON.stringify(project.src)})` }}
                    />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>{count}</span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((project, index) => {
            const content = (
              <>
                <div className="hrh-card-img">
                  <img src={project.src} alt={project.title} width={720} height={480} loading="lazy" draggable={false} />
                </div>
                <div className="hrh-cap" style={{ opacity: 0 }}>
                  <span>{project.title}</span>
                  <span>{index + 1}/{tiles.length}</span>
                </div>
              </>
            )
            return project.href ? (
              <a
                key={project.title}
                className="hrh-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
              >
                {content}
              </a>
            ) : (
              <div key={project.title} className="hrh-card">
                {content}
              </div>
            )
          })}
        </div>

        <div ref={footRef} className="hrh-foot">
          <p className="hrh-bio hrh-fade">{bio}</p>
          <span className="hrh-hint hrh-fade">{scrollHint}</span>
        </div>

        <nav className="hrh-nav hrh-fade" aria-label="Main navigation">
          <a href="#home">{brand}</a>
          <div className="hrh-links">
            {links.map((link, index) => (
              <React.Fragment key={link.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <a href={link.href}>{link.label}</a>
              </React.Fragment>
            ))}
          </div>
          <a href={cta.href}>{cta.label}</a>
        </nav>
      </div>
    </section>
  )
}
