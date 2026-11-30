import { NeonSign } from '../components/NeonSign'
import { Starfield } from '../components/Starfield'
import { Desert } from '../components/Desert'

/**
 * 1200×630 social share card. Only registered in development; render it with
 * `npm run og` to regenerate public/og-image.png.
 */
export function OgCardPage() {
  return (
    <div className="og-card">
      <Starfield />
      <div className="og-sign">
        <NeonSign />
      </div>
      <div className="og-copy">
        <p className="og-name">Nate Landon</p>
        <p className="og-title">Senior full-stack engineer</p>
        <p className="og-stack">C#/.NET · React · TypeScript · AI</p>
        <p className="og-url">natelandon.dev</p>
      </div>
      <Desert />
    </div>
  )
}
