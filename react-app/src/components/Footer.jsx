import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="tcn-footer">
      <div className="tcn-footer__elite">
        <p className="tcn-footer__kicker">Exclusive Club of TCN</p>
        <p className="tcn-footer__desc">
          ELITE takes action through its values and a methodic approach.
        </p>
        <Link className="tcn-footer__elite-link" to="/elite">
          Enter ELITE →
        </Link>
      </div>
      <div className="tcn-footer__links">
        <Link to="/value">Value</Link>
        <Link to="/events">Events</Link>
        <Link to="/members">Members</Link>
        <Link to="/partners">Partners</Link>
        <Link to="/about">About</Link>
        <Link to="/apply">Join</Link>
      </div>
      <p className="tcn-footer__copy">The Creative Nexus · Karachi, Pakistan</p>
    </footer>
  );
}
