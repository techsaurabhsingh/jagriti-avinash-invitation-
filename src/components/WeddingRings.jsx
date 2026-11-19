export default function WeddingRings() {
  return <div className="wedding-rings" aria-hidden="true">
    <svg viewBox="0 0 360 64" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="groom-ring-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#73542f"/><stop offset=".35" stopColor="#b49350"/><stop offset=".7" stopColor="#92703b"/><stop offset="1" stopColor="#c3a663"/>
        </linearGradient>
        <linearGradient id="bride-ring-gold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#8d672f"/><stop offset=".38" stopColor="#cdb16e"/><stop offset=".72" stopColor="#a58140"/><stop offset="1" stopColor="#c6a35d"/>
        </linearGradient>
        <linearGradient id="ring-highlight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8db"/><stop offset="1" stopColor="#d9c17f"/>
        </linearGradient>
      </defs>
      <g className="wedding-ring wedding-ring-left">
        <circle cx="24" cy="32" r="18" fill="none" stroke="url(#groom-ring-gold)" strokeWidth="1.5"/>
        <circle cx="24" cy="32" r="14.4" fill="none" stroke="url(#groom-ring-gold)" strokeWidth="1.1"/>
        <path d="M10.8 21.2a16.8 16.8 0 0 1 9.1-5.7" fill="none" stroke="url(#ring-highlight)" strokeWidth="1.2" strokeLinecap="round"/>
      </g>
      <g className="wedding-ring wedding-ring-right">
        <circle cx="336" cy="32" r="18" fill="none" stroke="url(#bride-ring-gold)" strokeWidth="1.5"/>
        <circle cx="336" cy="32" r="14.4" fill="none" stroke="url(#bride-ring-gold)" strokeWidth="1.1"/>
        <path d="M322.8 21.2a16.8 16.8 0 0 1 9.1-5.7" fill="none" stroke="url(#ring-highlight)" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="m347 8 6 6-6 6-6-6 6-6Z" fill="#fffaf0" fillOpacity=".55" stroke="url(#bride-ring-gold)" strokeWidth="1.15" strokeLinejoin="round"/>
        <path d="m341 14 6 1 6-1m-6-6v12" fill="none" stroke="url(#ring-highlight)" strokeWidth=".7" strokeLinecap="round"/>
      </g>
      <g className="wedding-ring-sparkle">
        <path d="M180 22 182.1 29.9 190 32 182.1 34.1 180 42 177.9 34.1 170 32 177.9 29.9Z" fill="#fff8dc" stroke="#c6a65b" strokeWidth=".8" strokeLinejoin="round"/>
        <circle cx="180" cy="32" r="1.2" fill="#d7bc72"/>
        <path d="M168 26v4m-2-2h4m20 7v4m-2-2h4" stroke="#d4b567" strokeWidth=".8" strokeLinecap="round"/>
      </g>
    </svg>
  </div>;
}
