/** Layered mesa and saguaro silhouettes along the bottom of the hero. Decorative. */
export function Desert() {
  return (
    <svg className="desert" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* far mesas */}
      <path
        fill="#4A3463"
        d="M0 210 L120 210 L150 170 L330 170 L360 205 L520 205 L560 150 L640 140 L700 150 L730 200 L900 200 L940 160 L1120 160 L1150 200 L1300 200 L1330 175 L1440 175 L1440 320 L0 320 Z"
      />
      {/* near butte with a flat top */}
      <path
        fill="#33244A"
        d="M0 260 L220 260 L250 215 L420 215 L445 255 L760 255 L790 225 L860 225 L885 262 L1180 262 L1210 230 L1380 230 L1405 262 L1440 262 L1440 320 L0 320 Z"
      />
      {/* ground */}
      <path fill="#231936" d="M0 285 C 300 275, 600 295, 900 283 S 1300 280, 1440 288 L1440 320 L0 320 Z" />
      {/* saguaros */}
      <g fill="#1A1229">
        <path d="M1062 290 v-78 a9 9 0 0 1 18 0 v78 z M1062 248 h-14 v-26 a7 7 0 0 1 14 0 z M1080 238 h14 v-30 a7 7 0 0 0 -14 0 z" />
        <path d="M188 292 v-56 a7 7 0 0 1 14 0 v56 z M202 262 h10 v-20 a5 5 0 0 0 -10 0 z" />
        <path d="M1296 292 v-40 a5 5 0 0 1 10 0 v40 z M1296 270 h-8 v-14 a4 4 0 0 1 8 0 z" />
      </g>
      {/* the highway, receding */}
      <path fill="#2A2826" d="M680 320 L712 283 L728 283 L760 320 Z" />
      <path fill="#F2C230" d="M718 320 L719 312 L721 312 L722 320 Z M719.4 304 L719.7 298 L720.3 298 L720.6 304 Z M719.8 292 L720 288 L720.2 292 Z" />
    </svg>
  )
}
