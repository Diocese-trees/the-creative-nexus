import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="tcn-footer">
      <div className="tcn-footer__grid">
        <div className="tcn-footer__brand">
          <svg viewBox="0 0 600 185" className="tcn-footer__logo" role="img" aria-label="The Creative Nexus">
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
          <p className="tcn-footer__tagline">
            Giving Support Circle &amp; Communities a new life in Karachi and across Pakistan.
          </p>
          <div className="tcn-footer__socials">
            <a href="https://www.instagram.com/tcncreativenexus/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://www.linkedin.com/showcase/tcnthecreativenexus/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Diocese-trees/the-creative-nexus" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="tcn-footer__col">
          <h4>Community</h4>
          <Link to="/who-we-are">Who we are</Link>
          <Link to="/why-community">Why a community?</Link>
          <Link to="/faces">Meet the faces</Link>
          <Link to="/how-to-join">How to join?</Link>
        </div>

        <div className="tcn-footer__col">
          <h4>Partners</h4>
          <Link to="/partners/organizations">Partner Organizations</Link>
          <Link to="/partners/businesses">Partner Businesses</Link>
          <Link to="/partners/startups">Startups</Link>
        </div>

        <div className="tcn-footer__col">
          <h4>Explore</h4>
          <Link to="/planned">What is planned?</Link>
          <Link to="/future">Future?</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/contact">Get in touch</Link>
          <Link to="/apply">Apply</Link>
        </div>
      </div>

      <div className="tcn-footer__bottom">
        <span>© 2026 The Creative Nexus · Karachi, Pakistan</span>
        <span>Say Goodbye to Gatekeepers.</span>
      </div>
    </footer>
  );
}
