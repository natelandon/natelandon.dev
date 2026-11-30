import { useEffect, useState } from 'react'
import { profile } from '../data'

/* ------------------------------------------------------------------
   Geometry (SVG user units, viewBox 0 0 460 412)
   ------------------------------------------------------------------ */

// L-shaped channel arrow: down the left side, round the corner, out to the right.
const ARROW_OUTLINE =
  'M 23 58 L 49 58 L 49 330 A 21 21 0 0 0 70 351 L 398 351 L 398 334 L 434 364 L 398 394 L 398 377 L 70 377 A 47 47 0 0 1 23 330 Z'

// Bulbs ride the arrow's centreline: x=36 down to y=330, a quarter turn (r=34), then y=364 to the right.
const BULB_SPACING = 21.5
function centrelinePoint(d: number) {
  const top = 72
  const down = 330 - top
  const arc = (Math.PI / 2) * 34
  if (d <= down) return { x: 36, y: top + d }
  if (d <= down + arc) {
    const a = Math.PI - (d - down) / 34 // 180° → 90° around (70, 330)
    return { x: 70 + 34 * Math.cos(a), y: 330 + 34 * Math.sin(a) }
  }
  return { x: 70 + (d - down - arc), y: 364 }
}
const BULB_END = 330 - 72 + (Math.PI / 2) * 34 + (404 - 70)
const BULBS = Array.from({ length: Math.floor(BULB_END / BULB_SPACING) + 1 }, (_, i) => centrelinePoint(i * BULB_SPACING))

function starPath(cx: number, cy: number, r: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.45
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`
  })
  return `M ${pts.join(' L ')} Z`
}
const STARS = [104, 158, 212].map((y) => starPath(428, y, 14))

const DISCS = 'HOWDY'.split('')

/* ------------------------------------------------------------------
   Bulb chase: fill left to right, hold, go dark, repeat
   ------------------------------------------------------------------ */
const HOLD = 10
const DARK = 5
const CYCLE = BULBS.length + HOLD + DARK
const TICK_MS = 70

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduced
}

function useBulbsLit(still: boolean) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (still) return
    const id = window.setInterval(() => setTick((t) => (t + 1) % CYCLE), TICK_MS)
    return () => window.clearInterval(id)
  }, [still])
  if (still) return BULBS.length
  return tick < BULBS.length + HOLD ? Math.min(tick + 1, BULBS.length) : 0
}

/* A neon tube: coloured glass with a hot, pale core. */
function Tube({ d, tone }: { d: string; tone: 'pink' | 'warm' }) {
  return (
    <g className={`tube tube-${tone}`}>
      <path className="tube-glass" d={d} filter="url(#neon-glow)" />
      <path className="tube-core" d={d} />
    </g>
  )
}

/**
 * Roadside motel sign drawn in SVG. The script tube flickers on at load, one
 * star buzzes now and then, and the arrow's bulbs chase left to right — all
 * held still when the visitor prefers reduced motion.
 */
export function NeonSign() {
  const reduced = usePrefersReducedMotion()
  const lit = useBulbsLit(reduced)

  return (
    <div className="sign" role="img" aria-label={`${profile.name}, ${profile.title}. Vacancy: open to senior roles.`}>
      <svg viewBox="0 0 460 412" aria-hidden="true">
        <defs>
          <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="near" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="far" />
            <feMerge>
              <feMergeNode in="far" />
              <feMergeNode in="far" />
              <feMergeNode in="near" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="cabinet-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#000" floodOpacity="0.55" />
          </filter>
          <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3d52" />
            <stop offset="0.5" stopColor="#23253a" />
            <stop offset="1" stopColor="#15161f" />
          </linearGradient>
          <linearGradient id="post" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#14151d" />
            <stop offset="0.45" stopColor="#363949" />
            <stop offset="1" stopColor="#14151d" />
          </linearGradient>
          <radialGradient id="pink-spill" cx="0.5" cy="0.5" r="0.65">
            <stop offset="0" stopColor="#ff4f8b" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ff4f8b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="warm-spill" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f2c230" stopOpacity="0.18" />
            <stop offset="1" stopColor="#f2c230" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Posts and the bracing behind everything */}
        <g className="steel">
          <rect x="166" y="230" width="11" height="182" fill="url(#post)" />
          <rect x="309" y="230" width="11" height="182" fill="url(#post)" />
          <rect x="166" y="318" width="154" height="6" fill="#1d1f2b" />
          <rect x="49" y="108" width="42" height="7" fill="url(#metal)" />
          <rect x="49" y="200" width="42" height="7" fill="url(#metal)" />
          <rect x="396" y="108" width="32" height="7" fill="url(#metal)" />
          <rect x="396" y="200" width="32" height="7" fill="url(#metal)" />
          <rect x="425" y="82" width="6" height="154" fill="url(#post)" />
          {DISCS.map((_, i) => (
            <rect key={i} x={161 + i * 40} y="52" width="4" height="30" fill="#2a2c3a" />
          ))}
        </g>

        {/* Letter discs */}
        <g className="discs">
          {DISCS.map((ch, i) => {
            const cx = 163 + i * 40
            return (
              <g key={i}>
                <circle cx={cx} cy="38" r="16.5" fill="#14151d" stroke="#2f3243" strokeWidth="2" />
                <circle cx={cx} cy="38" r="13.5" fill="none" stroke="#f6f1e4" strokeOpacity="0.16" strokeWidth="1" />
                <text x={cx} y="44.5" className="disc-letter" filter="url(#neon-glow)">
                  {ch}
                </text>
              </g>
            )
          })}
        </g>

        {/* Main cabinet */}
        <g filter="url(#cabinet-shadow)">
          <rect x="88" y="76" width="310" height="160" rx="16" fill="url(#metal)" />
        </g>
        <rect x="95" y="83" width="296" height="146" rx="11" fill="#141522" />
        <rect x="95" y="83" width="296" height="146" rx="11" fill="url(#pink-spill)" />
        <path d="M 104 84 H 382" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" />
        {[
          [100, 88],
          [386, 88],
          [100, 224],
          [386, 224],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#4a4d61" />
        ))}

        {/* Pink border tube, with its glass standoffs */}
        <Tube d="M 114 98 H 372 A 6 6 0 0 1 378 104 V 208 A 6 6 0 0 1 372 214 H 114 A 6 6 0 0 1 108 208 V 104 A 6 6 0 0 1 114 98 Z" tone="pink" />
        {[150, 243, 336].flatMap((x) => [
          <circle key={`t${x}`} cx={x} cy="98" r="2" fill="#6b6f86" />,
          <circle key={`b${x}`} cx={x} cy="214" r="2" fill="#6b6f86" />,
        ])}

        {/* Script name */}
        <g className="neon-script">
          <text x="243" y="172" textLength="232" lengthAdjust="spacingAndGlyphs" className="script-glass" filter="url(#neon-glow)">
            Nate Landon
          </text>
          <text x="243" y="172" textLength="232" lengthAdjust="spacingAndGlyphs" className="script-core">
            Nate Landon
          </text>
        </g>

        {/* Star pole */}
        <g className="stars-pole">
          {STARS.map((d, i) => (
            <g key={i} className={i === 2 ? 'star-buzz' : undefined}>
              <Tube d={d} tone="warm" />
            </g>
          ))}
        </g>

        {/* Sub-panel */}
        <rect x="120" y="252" width="246" height="42" rx="8" fill="url(#metal)" />
        <rect x="124" y="256" width="238" height="34" rx="5" fill="#13141f" />
        <text x="243" y="279" textLength="206" lengthAdjust="spacingAndGlyphs" className="sub-letters" filter="url(#neon-glow)">
          FULL-STACK ENGINEERING
        </text>

        {/* Arrow: channel box with a warm neon edge and running bulbs */}
        <path d={ARROW_OUTLINE} fill="#17151f" fillOpacity="0.92" />
        <path d={ARROW_OUTLINE} fill="url(#warm-spill)" />
        <Tube d={ARROW_OUTLINE} tone="warm" />
        {BULBS.map((b, i) => (
          <circle
            key={i}
            className={i < lit ? 'bulb on' : 'bulb'}
            cx={b.x}
            cy={b.y}
            r="4"
            filter={i < lit ? 'url(#neon-glow)' : undefined}
          />
        ))}
      </svg>
      <p className="sign-vacancy" aria-hidden="true">
        <span className="no">No</span> Vacancy
      </p>
    </div>
  )
}
