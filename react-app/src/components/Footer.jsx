import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="tcn-footer">
      <p>The Creative Nexus · Karachi, Pakistan</p>
      <div className="tcn-footer__links">
        <Link to="/events">Events</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/elite">Elite</Link>
        <Link to="/apply">Join</Link>
      </div>
    </footer>
  );
}
