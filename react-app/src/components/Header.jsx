import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/who-we-are', label: 'Who we are' },
  { to: '/why-community', label: 'Why' },
  { to: '/faces', label: 'Faces' },
  { to: '/partners/organizations', label: 'Partners' },
  { to: '/planned', label: 'Planned' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="tcn-header">
      <NavLink className="tcn-brand" to="/" aria-label="The Creative Nexus home">
        <svg viewBox="0 0 600 185" className="tcn-brand__svg" role="img" aria-label="TCN · The Creative Nexus">
          <path fill="#13294B" d="M 10,12 H 218 L 194,38 H 126 V 118 H 84 V 38 H 10 Z" />
          <path fill="#13294B" d="M 229,12 H 374 V 38 H 254 C 228,38 228,92 254,92 H 374 V 118 H 250 C 176,118 176,34 229,12 Z" />
          <circle cx="318" cy="65" r="21" fill="#C59636" />
          <path fill="#13294B" d="M 386,12 H 434 L 588,118 H 538 L 410,38 H 386 Z" />
          <path fill="#13294B" d="M 386,47 H 410 L 427,58 V 118 H 386 Z" />
          <path fill="#13294B" d="M 547,12 H 588 V 105 L 547,76 Z" />
          <text
            x="299"
            y="164"
            fill="#13294B"
            fontFamily="'Bank Gothic', 'Michroma', sans-serif"
            fontSize="22.5"
            fontWeight="700"
            letterSpacing="11.2"
            textAnchor="middle"
          >
            THE CREATIVE NEXUS
          </text>
        </svg>
      </NavLink>
      <nav className="tcn-nav" aria-label="Primary navigation">
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'is-active' : '')}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink className="tcn-nav__cta" to="/apply">
          Apply
        </NavLink>
      </nav>
    </header>
  );
}
