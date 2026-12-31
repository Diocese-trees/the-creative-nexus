import { useState } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import ElitePage from './components/ElitePage.jsx';
import { ACTIVITIES, APPLY_TRACKS, CURRENT_EVENT, TCN_PAGES } from './data/pages.js';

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

function ActivityStack() {
  return (
    <section className="lo-section" aria-label="Inside a TCN Session">
      <p className="lo-kicker">POWERED BY TCN · LINKED OUT</p>
      <h2 className="lo-heading">WHAT HAPPENS IN THE ROOM</h2>
      <div className="lo-stack">
        {ACTIVITIES.map((item, idx) => (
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
  );
}

function HomePage() {
  return (
    <>
      <section className="lo-hero">
        <div className="lo-ghost" aria-hidden="true">TCN</div>
        <p className="lo-kicker">KARACHI, PAKISTAN</p>
        <h1 className="lo-display">
          <span>THE CREATIVE</span> NEXUS
        </h1>
        <p className="lo-lead">
          Where creativity is possible. A governed membership community for builders, strategists, and creators across Pakistan.
        </p>
        <div className="lo-date-pill">
          <strong>LINKED OUT · 28 NOV. 2026</strong>
          <span>FLAGSHIP TCN SESSION</span>
        </div>
        <div className="tcn-actions">
          <Link className="tcn-btn tcn-btn--primary" to="/apply">
            Apply for Membership
          </Link>
          <Link className="tcn-btn" to="/who-we-are">
            Who we are
          </Link>
        </div>
      </section>

      <MediaStrip
        items={[
          { type: 'video', label: 'TCN Showcase Reel', caption: 'Video showcase slot' },
          { type: 'image', label: 'Linked Out Karachi', caption: 'Event photography slot' },
          { type: 'image', label: 'Community Rooms', caption: 'Member photography slot' },
        ]}
      />

      <ActivityStack />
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
      {/* ELITE renders as its own standalone landing page without TCN chrome */}
      <Route path="/elite" element={<ElitePage />} />
      <Route path="/*" element={<TcnLayout />} />
    </Routes>
  );
}
