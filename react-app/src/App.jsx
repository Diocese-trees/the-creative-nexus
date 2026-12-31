import { useState } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import ElitePage from './components/ElitePage.jsx';
import {
  ALL_PILLARS,
  APPLY_TRACKS,
  CURRENT_EVENT,
  FLOW_STEPS,
  LANDING_FAQ,
  MAIN_PILLARS,
  MEMBER_GAINS,
  SHOWREEL_ROWS,
  TCN_PAGES,
} from './data/pages.js';

function MediaStrip({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <section className="lo-media-grid" aria-label="Images and videos showcase">
      {items.map((m) => (
        <div key={m.label} className={`lo-media-slot lo-media-slot--${m.type}`}>
          <span className="lo-media-badge">{m.type === 'video' ? 'VIDEO' : 'IMAGE'}</span>
          <strong>{m.label}</strong>
          <p>{m.caption}</p>
        </div>
      ))}
    </section>
  );
}

function PartnerSubnav() {
  return (
    <nav className="lo-subnav" aria-label="Partner categories">
      <NavLink to="/partners/organizations">Organizations</NavLink>
      <NavLink to="/partners/businesses">Businesses</NavLink>
      <NavLink to="/partners/startups">Startups</NavLink>
    </nav>
  );
}

function HeroArt() {
  return (
    <div className="tcn-art" aria-hidden="true">
      <svg viewBox="0 0 560 120" className="tcn-art__svg">
        <rect x="8" y="18" width="90" height="84" rx="18" fill="#13294B" />
        <circle cx="53" cy="60" r="20" fill="#C59636" />
        <path d="M98 60 H168" stroke="#0B0D10" strokeWidth="4" strokeDasharray="8 6" />
        <polygon points="168,20 228,100 108,100" fill="none" stroke="#13294B" strokeWidth="4" />
        <text x="295" y="72" fontSize="42" fontWeight="900" fill="#0B0D10" letterSpacing="4">
          TCN
        </text>
        <circle cx="404" cy="60" r="8" fill="#C59636" />
        <rect x="430" y="28" width="120" height="64" rx="32" fill="#0B0D10" />
        <text x="490" y="66" textAnchor="middle" fontSize="14" fontWeight="800" fill="#F7F8FA" letterSpacing="3">
          PAKISTAN
        </text>
      </svg>
    </div>
  );
}

function Flowchart() {
  return (
    <div className="tcn-flow" aria-label="How TCN works flowchart">
      {FLOW_STEPS.map((s, idx) => (
        <div key={s.step} className="tcn-flow__item">
          <div className="tcn-flow__node">
            <span className="tcn-flow__num">{s.step}</span>
            <strong>{s.label}</strong>
            <small>{s.desc}</small>
          </div>
          {idx < FLOW_STEPS.length - 1 && (
            <span className="tcn-flow__arrow" aria-hidden="true">→</span>
          )}
        </div>
      ))}
    </div>
  );
}

function Showreel() {
  return (
    <section className="lo-section" aria-label="Image Showreel">
      <p className="lo-kicker">SHOWREEL</p>
      <h2 className="lo-heading">FRAMES THAT MOVE</h2>
      <div className="tcn-reel">
        {SHOWREEL_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="tcn-reel__row">
            {row.map((tile) => (
              <a
                key={tile.title}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`tcn-reel__tile ${rIdx % 2 === 0 ? 'is-navy' : 'is-ink'}`}
              >
                <span className="lo-media-badge">{tile.tag}</span>
                <strong>{tile.title}</strong>
                <small>Open link ↗</small>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function QuestionStrip() {
  const [open, setOpen] = useState(0);
  return (
    <section className="lo-section" aria-label="Common Questions">
      <p className="lo-kicker">QUICK ANSWERS</p>
      <h2 className="lo-heading">QUESTIONS?</h2>
      <div className="tcn-faq">
        {LANDING_FAQ.map((item, idx) => (
          <button
            key={item.q}
            type="button"
            className={`tcn-faq__item ${open === idx ? 'is-open' : ''}`}
            onClick={() => setOpen(open === idx ? -1 : idx)}
          >
            <span className="tcn-faq__q">
              {item.q}
              <strong>{open === idx ? '−' : '+'}</strong>
            </span>
            {open === idx && <p className="tcn-faq__a">{item.a}</p>}
          </button>
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="lo-hero">
        <div className="lo-ghost" aria-hidden="true">TCN</div>
        <p className="lo-kicker">The Synapse is activated at Creative Nexus</p>
        <h1 className="lo-display">
          <span>Support Circles</span> Reborn.
        </h1>
        <p className="lo-lead">
          Say Goodbye to Gatekeepers. Stay Connected to be Promoted.
        </p>
        <HeroArt />
        <div className="tcn-actions">
          <Link className="tcn-btn tcn-btn--primary" to="/apply">
            Apply for Membership
          </Link>
          <Link className="tcn-btn" to="/who-we-are">
            Who we are
          </Link>
        </div>
      </section>

      <section className="lo-section" aria-label="Our Belief">
        <p className="lo-kicker">Unique Proposition</p>
        <h2 className="lo-heading">Just give us your brand.</h2>
        <div className="tcn-usp">
          <p>
            Talented people do not lack talent. They lack visibility, the right platform, the right people, and the right mentors. You do not need to pay us a single cent of your hard-earned money.
          </p>
        </div>
      </section>

      <section className="lo-section" aria-label="Mission and Vision">
        <div className="tcn-grid">
          <SpotlightCard>
            <p className="lo-tag">Mission</p>
            <h3>Self-sufficient talent</h3>
            <p>To help talent get the recognition they need to become self-sufficient professionals.</p>
          </SpotlightCard>
          <SpotlightCard>
            <p className="lo-tag">Vision</p>
            <h3>Independent startups</h3>
            <p>To support budding startups, SMEs, and other verticals to become self-independent.</p>
          </SpotlightCard>
        </div>
      </section>

      <section className="lo-section" aria-label="Content Pillars and Values">
        <p className="lo-kicker">Main Pillars</p>
        <h2 className="lo-heading">Creativity. Storytelling. Empathy.</h2>
        <div className="tcn-grid">
          {MAIN_PILLARS.map((p) => (
            <SpotlightCard key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </SpotlightCard>
          ))}
        </div>
        <div className="lo-subnav" style={{ marginTop: '1.25rem', justifyContent: 'flex-start' }}>
          {ALL_PILLARS.map((pillar) => (
            <span key={pillar} className="tcn-pill">{pillar}</span>
          ))}
        </div>
      </section>

      <section className="lo-section" aria-label="What we do">
        <p className="lo-kicker">What we do</p>
        <h2 className="lo-heading">For you, inside TCN</h2>
        <Flowchart />
        <div className="lo-stack" style={{ marginTop: '1.5rem' }}>
          {MEMBER_GAINS.map((item, idx) => (
            <div
              key={item}
              className={`lo-band ${idx % 2 === 0 ? 'lo-band--navy' : 'lo-band--ink'}`}
            >
              <span>0{idx + 1}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>

      <Showreel />
      <QuestionStrip />
    </>
  );
}

function ContentRoute({ slug, isPartner = false }) {
  const page = TCN_PAGES[slug];
  return (
    <>
      <section className="lo-hero lo-hero--compact">
        <p className="lo-kicker">{page.eyebrow}</p>
        <h1 className="lo-display">{page.title}</h1>
        <p className="lo-lead">{page.lead}</p>
        {isPartner && <PartnerSubnav />}
      </section>
      <MediaStrip items={page.media} />
      <section className="tcn-grid" aria-label={page.title}>
        {page.cards.map((card) => (
          <SpotlightCard key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </SpotlightCard>
        ))}
      </section>
    </>
  );
}

function ApplyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Karachi');
  const [track, setTrack] = useState(APPLY_TRACKS[0].value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="lo-section lo-apply">
      <p className="lo-kicker">APPLICATIONS</p>
      <h1 className="lo-display">
        <span>APPLY</span> TO TCN
      </h1>
      <p className="lo-lead">Apply for membership or become part of the team.</p>

      {submitted ? (
        <div className="lo-confirm">
          <h2>Received, {name}.</h2>
          <p>
            Track: <strong>{track}</strong> · City: <strong>{city}</strong>.
          </p>
          <p>We review every application personally.</p>
          <button type="button" className="tcn-btn" onClick={() => setSubmitted(false)}>
            Submit another
          </button>
        </div>
      ) : (
        <form className="lo-form" onSubmit={handleSubmit}>
          <label>
            Track
            <select value={track} onChange={(e) => setTrack(e.target.value)}>
              {APPLY_TRACKS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </label>
          <label>
            Full name
            <input type="text" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            City
            <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} />
          </label>
          <button type="submit" className="tcn-btn tcn-btn--primary">
            Submit Application
          </button>
        </form>
      )}
    </section>
  );
}

/* Unlisted event-only signup & promo page (not linked in nav or footer). */
function UnlistedEventPage() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setDone(true);
  };

  return (
    <section className="lo-section lo-apply">
      <p className="lo-kicker">{CURRENT_EVENT.eyebrow}</p>
      <h1 className="lo-display">{CURRENT_EVENT.title}</h1>
      <p className="lo-lead">{CURRENT_EVENT.summary}</p>
      <div className="lo-venue" style={{ marginTop: '1.5rem', marginBottom: '1.5rem', textAlign: 'left' }}>
        <div className="lo-venue__grid">
          <div className="lo-venue__item">
            <span className="lo-venue__label">Date</span>
            <p className="lo-venue__value">{CURRENT_EVENT.date} ({CURRENT_EVENT.day})</p>
          </div>
          <div className="lo-venue__item">
            <span className="lo-venue__label">Time</span>
            <p className="lo-venue__value">{CURRENT_EVENT.time}</p>
          </div>
          <div className="lo-venue__item">
            <span className="lo-venue__label">Venue</span>
            <p className="lo-venue__value">{CURRENT_EVENT.venue}</p>
          </div>
        </div>
      </div>

      {done ? (
        <div className="lo-confirm">
          <h2>Seat reserved, {name}.</h2>
          <p>{CURRENT_EVENT.promo}</p>
        </div>
      ) : (
        <form className="lo-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </label>
          <label>
            Email or Instagram handle
            <input type="text" required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="@handle or email" />
          </label>
          <button type="submit" className="tcn-btn tcn-btn--primary">
            Reserve Seat
          </button>
        </form>
      )}
    </section>
  );
}

function TcnLayout() {
  return (
    <div id="top" className="lo-shell">
      <Header />
      <main className="tcn-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/who-we-are" element={<ContentRoute slug="who-we-are" />} />
          <Route path="/why-community" element={<ContentRoute slug="why-community" />} />
          <Route path="/faces" element={<ContentRoute slug="faces" />} />
          <Route path="/partners/organizations" element={<ContentRoute slug="partners/organizations" isPartner />} />
          <Route path="/partners/businesses" element={<ContentRoute slug="partners/businesses" isPartner />} />
          <Route path="/partners/startups" element={<ContentRoute slug="partners/startups" isPartner />} />
          <Route path="/how-to-join" element={<ContentRoute slug="how-to-join" />} />
          <Route path="/planned" element={<ContentRoute slug="planned" />} />
          <Route path="/future" element={<ContentRoute slug="future" />} />
          <Route path="/resources" element={<ContentRoute slug="resources" />} />
          <Route path="/contact" element={<ContentRoute slug="contact" />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="/event-live" element={<UnlistedEventPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/elite" element={<ElitePage />} />
      <Route path="/*" element={<TcnLayout />} />
    </Routes>
  );
}
