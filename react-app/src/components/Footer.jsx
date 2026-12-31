import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="tcn-footer">
      <p>© 2026 The Creative Nexus (TCN) · Governed builder network anchored in Karachi, Pakistan.</p>
      <div className="tcn-footer__links">
        <Link to="/privacy">Privacy</Link>
        <span>·</span>
        <Link to="/terms">Terms</Link>
      </div>
    </footer>
  );
}
