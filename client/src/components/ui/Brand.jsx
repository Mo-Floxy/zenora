import { Link } from 'react-router-dom'

export default function Brand({ compact = false, onClick }) {
  return (
    <Link to="/" className={`brand ${compact ? 'brand--compact' : ''}`} onClick={onClick} aria-label="ZENORA home">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="zenora-mark" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#13C8B4" />
              <stop offset="1" stopColor="#65E6F0" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="19" stroke="url(#zenora-mark)" strokeWidth="1.4" opacity=".55" />
          <path
            d="M16 16.5h17L16 31.5h17"
            stroke="url(#zenora-mark)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12.5 35.5c6.5 4 16.5 4 23 0" stroke="url(#zenora-mark)" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
        </svg>
      </span>
      <span className="brand__type">
        <span className="brand__name">ZENORA</span>
        {!compact && <span className="brand__tagline">Travel Beyond Limits.</span>}
      </span>
    </Link>
  )
}
