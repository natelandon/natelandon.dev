/**
 * A flying saucer that drifts in from the right, stops over the mesas to
 * shine its beam down, then zips off to the left. Decorative; parked and
 * still when the visitor prefers reduced motion.
 */
export function Ufo() {
  return (
    <div className="ufo" aria-hidden="true">
      <div className="ufo-craft">
        <svg viewBox="0 0 120 120" width="120" height="120">
          <defs>
            <linearGradient id="ufo-hull" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9dbe6" />
              <stop offset="0.45" stopColor="#8d91a6" />
              <stop offset="1" stopColor="#3b3e52" />
            </linearGradient>
            <radialGradient id="ufo-dome" cx="0.38" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#e8fffb" stopOpacity="0.95" />
              <stop offset="0.35" stopColor="#3fe0d0" stopOpacity="0.75" />
              <stop offset="1" stopColor="#1b5f66" stopOpacity="0.85" />
            </radialGradient>
            <linearGradient id="ufo-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bff8ee" stopOpacity="0.75" />
              <stop offset="1" stopColor="#3fe0d0" stopOpacity="0" />
            </linearGradient>
            <filter id="ufo-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* tractor beam */}
          <path className="ufo-beam" d="M 48 44 L 72 44 L 104 120 L 16 120 Z" fill="url(#ufo-beam)" />

          {/* dome */}
          <path d="M 42 34 A 18 17 0 0 1 78 34 Z" fill="url(#ufo-dome)" stroke="#9de9e0" strokeOpacity="0.5" />
          <path d="M 49 26 Q 54 20 61 19" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.6" fill="none" strokeLinecap="round" />

          {/* hull */}
          <ellipse cx="60" cy="38" rx="44" ry="10" fill="url(#ufo-hull)" />
          <ellipse cx="60" cy="35" rx="40" ry="5" fill="#ffffff" fillOpacity="0.18" />
          <ellipse cx="60" cy="44" rx="20" ry="4" fill="#23253a" />

          {/* rim lights */}
          <g filter="url(#ufo-glow)">
            {[26, 40, 54, 66, 80, 94].map((x, i) => (
              <circle key={x} className="ufo-light" style={{ ['--i' as string]: i }} cx={x} cy="40" r="2.4" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}
