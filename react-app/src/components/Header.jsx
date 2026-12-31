import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/value', label: 'Value' },
  { to: '/elite', label: 'Elite' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/members', label: 'Members' },
  { to: '/partners', label: 'Partners' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="tcn-header">
      <NavLink className="tcn-brand" to="/" aria-label="The Creative Nexus home">
        TCN <span>·</span> THE CREATIVE NEXUS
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
      </nav>
    </header>
  );
}
