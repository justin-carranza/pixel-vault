// A decorative retro CRT illustration made with SVG shapes.
export default function RetroTV() {
  return <svg className="hero-tv" viewBox="0 0 520 430" role="img" aria-label="Retro computer screen with a pixel sunset and game controller">
    <defs>
      <linearGradient id="tvSun" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffe46e"/><stop offset="1" stopColor="#fa729b"/></linearGradient>
      <linearGradient id="tvScreen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4bcaca"/><stop offset="1" stopColor="#6453bb"/></linearGradient>
      <pattern id="tvGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ffffff" opacity=".14" strokeWidth="1"/></pattern>
    </defs>
    <path d="M70 328 32 347v28l38-16Z" fill="#20163d" opacity=".4"/>
    <path d="M83 62h331l43 41v232l-40 40H83l-42-40V103Z" fill="#252044" stroke="#11132a" strokeWidth="11"/>
    <path d="M76 85h333l26 26v200l-26 30H76l-26-30V111Z" fill="#efe8d8" stroke="#11132a" strokeWidth="11"/>
    <rect x="78" y="111" width="325" height="191" rx="12" fill="#111630" stroke="#11132a" strokeWidth="10"/>
    <rect x="91" y="123" width="298" height="166" rx="5" fill="url(#tvScreen)"/>
    <rect x="91" y="123" width="298" height="166" fill="url(#tvGrid)"/>
    <circle cx="244" cy="183" r="62" fill="url(#tvSun)"/>
    <path d="M182 191h124m-124 11h124m-120 11h116m-109 11h105m-88 11h70" stroke="#6d4ead" strokeWidth="5" opacity=".8"/>
    <path d="m91 286 64-72 42 43 44-64 65 74 38-43 45 62Z" fill="#343777"/>
    <path d="m91 287 49-39 32 25 34-29 56 44" fill="#22265a"/>
    <path d="m91 276 70-13 38 11 41-15 48 10 47-9 54 17" fill="none" stroke="#5bf0d5" strokeWidth="5"/>
    <text x="240" y="151" fill="#fffcd6" fontSize="11" fontFamily="monospace" fontWeight="900" letterSpacing="3" textAnchor="middle">PRESS START</text>
    <rect x="93" y="314" width="176" height="11" rx="3" fill="#c8bdc7"/><rect x="93" y="332" width="142" height="6" rx="3" fill="#c8bdc7"/>
    <circle cx="381" cy="320" r="11" fill="#f59bb5" stroke="#272141" strokeWidth="5"/>
    <path d="M175 375h155l19 30H157Z" fill="#e1d6d4" stroke="#15132d" strokeWidth="9"/>
    <path d="M101 412h300" stroke="#181431" strokeWidth="15" strokeLinecap="round"/>
    <path d="m33 102 12-8m-6 14 12-8M442 40l6 13 14 2-11 9 3 14-12-7-12 7 2-14-10-9 14-2Z" fill="#ffe36a" stroke="#12132b" strokeWidth="4"/>
    <path d="m453 287-2 21m-10-10h22M27 258v20m-10-10h20" stroke="#fff185" strokeWidth="7"/>
    <g transform="translate(306 295) rotate(-13)">
      <path d="M27 38q-9-22 16-28h51q22 6 16 28l-8 24q-6 15-19-1L76 53H60l-7 8Q40 77 34 62Z" fill="#fcdf8f" stroke="#211736" strokeWidth="7"/>
      <path d="M48 30v23M37 41h23" stroke="#342244" strokeWidth="7"/>
      <circle cx="86" cy="35" r="5" fill="#e96c99"/><circle cx="97" cy="45" r="5" fill="#6dc9cd"/>
    </g>
  </svg>;
}
