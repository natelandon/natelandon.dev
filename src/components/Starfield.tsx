/**
 * Desert night sky: a few hundred stars, thickest overhead and thinning
 * toward the horizon glow, with a handful of bright ones that twinkle.
 * Positions come from a seeded generator so the sky is the same on every visit.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Star = { x: number; y: number; r: number; o: number; tint: string; twinkle: boolean; delay: number; dur: number }

const W = 1440
const H = 640
const TINTS = ['#ffffff', '#ffffff', '#ffffff', '#fff4d6', '#dfe9ff', '#ffe1ec']

function makeStars(count: number): Star[] {
  const rand = mulberry32(66)
  const stars: Star[] = []
  while (stars.length < count) {
    const x = rand() * W
    const y = rand() * H
    // Keep more stars high in the sky; let them thin out toward the horizon.
    if (rand() > 1 - (y / H) * 0.85) continue
    const big = rand() < 0.07
    stars.push({
      x,
      y,
      r: big ? 1.4 + rand() * 0.9 : 0.5 + rand() * 0.7,
      o: big ? 0.85 + rand() * 0.15 : 0.35 + rand() * 0.45,
      tint: TINTS[Math.floor(rand() * TINTS.length)],
      twinkle: big || rand() < 0.12,
      delay: rand() * 6,
      dur: 2.5 + rand() * 3.5,
    })
  }
  return stars
}

const STARS = makeStars(260)

export function Starfield() {
  return (
    <>
    <svg className="stars" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <filter id="star-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={s.x.toFixed(1)}
          cy={s.y.toFixed(1)}
          r={s.r.toFixed(2)}
          fill={s.tint}
          opacity={s.o.toFixed(2)}
          filter={s.r > 1.3 ? 'url(#star-glow)' : undefined}
          className={s.twinkle ? 'twinkle' : undefined}
          style={s.twinkle ? { animationDelay: `${s.delay.toFixed(2)}s`, animationDuration: `${s.dur.toFixed(2)}s` } : undefined}
        />
      ))}
    </svg>
    <div className="shooting-star" aria-hidden="true">
      <span />
    </div>
    </>
  )
}
