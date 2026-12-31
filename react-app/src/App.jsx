import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import { ACTIVITIES, MEMBERSHIP_TIERS, PAGES } from './data/pages.js';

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

function SessionCard() {
  const { meta } = PAGES.events;
  return (
    <section className="lo-venue" aria-label="Next TCN Gathering">
      <p className="lo-kicker">NEXT GATHERING · LINKED OUT</p>
      <div className="lo-venue__grid">
        {meta.map((m) => (
          <div key={m.label} className="lo-venue__item">
            <span className="lo-venue__label">{m.label}</span>
            <p className="lo-venue__value">{m.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TiersGrid() {
  return (
    <section className="lo-section" aria-label="TCN Membership Tiers">
      <p className="lo-kicker">THE CREATIVE NEXUS</p>
      <h2 className="lo-heading">MEMBERSHIP</h2>
      <div className="tcn-grid">
        {MEMBERSHIP_TIERS.map((tier) => (
          <SpotlightCard key={tier.name}>
            <p className="lo-tag">{tier.tag}</p>
            <h3>{tier.name}</h3>
            <ul className="lo-perks">
              {tier.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <Link className="lo-link" to="/apply">
              Request access →
            </Link>
          </SpotlightCard>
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
        <p className="lo-kicker">KARACHI, PAKISTAN · EST. FOR BUILDERS</p>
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
            Join TCN
          </Link>
          <Link className="tcn-btn" to="/events">
            See Linked Out
          </Link>
        </div>
      </section>

      <TiersGrid />
      <ActivityStack />
      <SessionCard />
    </>
  );
}

function EventsPage() {
  return (
    <>
      <section className="lo-hero lo-hero--compact">
        <p className="lo-kicker">{PAGES.events.eyebrow}</p>
        <h1 className="lo-display">
          <span>LINKED</span> OUT
        </h1>
        <p className="lo-lead">{PAGES.events.lead}</p>
      </section>
      <SessionCard />
      <ActivityStack />
    </>
  );
}

function MembershipPage() {
  return (
    <>
      <section className="lo-hero lo-hero--compact">
        <p className="lo-kicker">{PAGES.membership.eyebrow}</p>
        <h1 className="lo-display">{PAGES.membership.title}</h1>
        <p className="lo-lead">{PAGES.membership.lead}</p>
      </section>
      <TiersGrid />
    </>
  );
}

function ElitePage() {
  const page = PAGES.elite;
  return (
    <>
      <section className="lo-hero lo-hero--compact">
        <p className="lo-kicker">{page.eyebrow}</p>
        <h1 className="lo-display">{page.title}</h1>
        <p className="lo-lead">{page.lead}</p>
      </section>
      <section className="tcn-grid" aria-label="Elite overview">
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
  const [tier, setTier] = useState('Community');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="lo-section lo-apply">
      <p className="lo-kicker">MEMBERSHIP DESK</p>
      <h1 className="lo-display">
        <span>JOIN</span> TCN
      </h1>
      <p className="lo-lead">Drop your details. We read every request ourselves.</p>

      {submitted ? (
        <div className="lo-confirm">
          <h2>Request received, {name}.</h2>
          <p>
            Tier: <strong>{tier}</strong> · City: <strong>{city}</strong>.
          </p>
          <p>Mention <strong>Linked Out</strong> when you DM TCN on Instagram.</p>
          <button type="button" className="tcn-btn" onClick={() => setSubmitted(false)}>
            Submit another
          </button>
        </div>
      ) : (
        <form className="lo-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            City
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
          <label>
            Tier
            <select value={tier} onChange={(e) => setTier(e.target.value)}>
              {MEMBERSHIP_TIERS.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.tag})
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="tcn-btn tcn-btn--primary">
            Request Invite
          </button>
        </form>
      )}
    </section>
  );
}

export default function App() {
  return (
    <div id="top" className="lo-shell">
      <Header />
      <main className="tcn-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/elite" element={<ElitePage />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
