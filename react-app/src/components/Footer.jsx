import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="tcn-footer">
      <div className="tcn-footer__links">
        <Link to="/who-we-are">Who we are</Link>
        <Link to="/why-community">Why a community?</Link>
        <Link to="/faces">Meet the faces</Link>
        <Link to="/partners/organizations">Partner Organizations</Link>
        <Link to="/partners/businesses">Partner Businesses</Link>
        <Link to="/partners/startups">Startups</Link>
        <Link to="/how-to-join">How to join?</Link>
        <Link to="/planned">What is planned?</Link>
        <Link to="/future">Future?</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/contact">Get in touch</Link>
        <Link to="/apply">Apply</Link>
      </div>
      <div className="tcn-footer__elite">
        <p className="tcn-footer__kicker">Separate Website · Exclusive Club</p>
        <p className="tcn-footer__desc">
          ELITE operates as a separate club taking action through its values and a methodic approach.
        </p>
        <a className="tcn-footer__elite-link" href={`${import.meta.env.BASE_URL}elite.html`}>
          Open ELITE →
        </a>
      </div>
      <p className="tcn-footer__copy">The Creative Nexus · Karachi, Pakistan</p>
    </footer>
  );
}
