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
        TCN<span className="tcn-dot">.</span>
        <span className="tcn-brand__sub">THE CREATIVE NEXUS</span>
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
