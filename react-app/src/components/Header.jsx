import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/value', label: 'Value' },
  { to: '/events', label: 'Events' },
  { to: '/members', label: 'Members' },
  { to: '/partners', label: 'Partners' },
  { to: '/about', label: 'About' },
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
            end={item.to === '/'}
            className={({ isActive }) => (isActive ? 'is-active' : '')}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink className="tcn-nav__cta" to="/apply">
          Join
        </NavLink>
      </nav>
    </header>
  );
}
