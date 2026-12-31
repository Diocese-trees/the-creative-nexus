import { useState } from 'react';
import { Link } from 'react-router-dom';

const CHAPTERS = [
  { id: 'essence', num: '01', label: 'Essence' },
  { id: 'brackets', num: '02', label: 'The Brackets' },
  { id: 'standard', num: '03', label: 'The Standard' },
  { id: 'desk', num: '04', label: 'The Desk' },
];

export default function ElitePage() {
  const [active, setActive] = useState('essence');

  return (
    <div className="el-page">
      <header className="el-topbar">
        <span className="el-mono">PRIVATE CIRCLE · NO. 01</span>
        <Link className="el-topbar__back" to="/">
          The Creative Nexus ↗
        </Link>
      </header>

      <section className="el-mast">
        <div className="el-mast__left">
          <p className="el-mono el-mono--teal">AN EXECUTIVE CIRCLE · KARACHI</p>
          <h1 className="el-wordmark">
            <img
              src={`${import.meta.env.BASE_URL}elite/wordmark-gold.png`}
              alt="ELITE by TCN"
              width="932"
              height="360"
            />
          </h1>
          <p className="el-tagline">Transmorphing Minds into Self</p>
        </div>
        <div className="el-mast__right">
          <p className="el-manifesto">
            Quiet demeanour. Loud output. An executive circle operating on values and a methodic approach.
          </p>
          <button
            type="button"
            className="el-cta"
            onClick={() => setActive('desk')}
          >
            Request the Desk →
          </button>
        </div>
      </section>

      <nav className="el-chapters" role="tablist" aria-label="ELITE chapters">
        {CHAPTERS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active === c.id}
            className={`el-chapter ${active === c.id ? 'is-active' : ''}`}
            onClick={() => setActive(c.id)}
          >
            <span>{c.num}</span>
            <strong>{c.label}</strong>
          </button>
        ))}
      </nav>

      <main className="el-spread" role="tabpanel">
        {active === 'essence' && (
          <section className="el-split">
            <div className="el-split__lead">
              <p className="el-mono el-mono--teal">CHAPTER 01</p>
              <h2 className="el-serif-xl">Self-actualization is not a privilege.</h2>
            </div>
            <div className="el-split__body">
              <p className="el-drop">
                The thought that self-actualization is a myth, or the property of
                only a few, is a lie. You are not just a mind. You are a self
                with an EGO, and that EGO knows when Service, Empathy, and
                Connection need to drive the body in one direction.
              </p>
            </div>
          </section>
        )}

        {active === 'brackets' && (
          <section className="el-brackets">
            <div className="el-bracket-row">
              <span className="el-mono el-mono--teal">01</span>
              <h3>What</h3>
              <p>An executive circle inside The Creative Nexus built around clarity, craft, and accountable execution.</p>
            </div>
            <div className="el-bracket-row">
              <span className="el-mono el-mono--teal">02</span>
              <h3>When</h3>
              <p>Cohort windows open intentionally. Dates are issued directly through the ELITE desk.</p>
            </div>
            <div className="el-bracket-row">
              <span className="el-mono el-mono--teal">03</span>
              <h3>Who</h3>
              <p>Builders, strategists, and leaders who let the work speak first.</p>
            </div>
          </section>
        )}

        {active === 'standard' && (
          <section className="el-band-dark">
            <p className="el-mono el-mono--gold">CHAPTER 03 · THE STANDARD</p>
            <h2 className="el-serif-xl el-light">Seven virtues, five prohibitions.</h2>
            <p className="el-band-copy">
              The demeanour is quiet because the work is loud. The seven virtues
              govern conduct; the five prohibitions govern the work.
            </p>
          </section>
        )}

        {active === 'desk' && (
          <section className="el-band-teal">
            <p className="el-mono el-mono--light">CHAPTER 04 · THE DESK</p>
            <h2 className="el-serif-xl el-light">Write with your work, not just your interest.</h2>
            <p className="el-band-copy">
              One desk handles applications, referrals, and partnership questions.
            </p>
            <Link className="el-cta el-cta--gold" to="/apply">
              Open Application →
            </Link>
          </section>
        )}
      </main>

      <footer className="el-footer">
        <span className="el-mono">ELITE BY TCN · KARACHI, PAKISTAN</span>
        <Link to="/">Return to The Creative Nexus</Link>
      </footer>
    </div>
  );
}
