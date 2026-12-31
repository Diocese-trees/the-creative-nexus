import { useState } from 'react';
import { Link } from 'react-router-dom';

const TABS = [
  { id: 'essence', label: '01 · Essence' },
  { id: 'brackets', label: '02 · Brackets' },
  { id: 'standard', label: '03 · Standard' },
  { id: 'contact', label: '04 · Desk' },
];

export default function ElitePage() {
  const [active, setActive] = useState('essence');

  return (
    <div className="el-shell">
      <section className="el-hero">
        <p className="el-eyebrow">An executive circle inside The Creative Nexus</p>
        <h1 className="el-wordmark">
          <img
            src={`${import.meta.env.BASE_URL}elite/wordmark-gold.png`}
            alt="ELITE by TCN"
            width="932"
            height="360"
          />
        </h1>
        <p className="el-sub">Transmorphing Minds into Self</p>
        <div className="el-hero__actions">
          <button
            type="button"
            className="el-btn el-btn--teal"
            onClick={() => setActive('contact')}
          >
            Write to the Desk
          </button>
          <Link className="el-btn" to="/">
            Back to TCN
          </Link>
        </div>
      </section>

      <nav className="el-tabs" role="tablist" aria-label="ELITE sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            className={`el-tab ${active === t.id ? 'is-active' : ''}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="el-panel" role="tabpanel">
        {active === 'essence' && (
          <div className="el-surface">
            <p className="el-eyebrow">01 · Essence</p>
            <h2 className="el-h2">Self-actualization is not a privilege</h2>
            <p className="el-p">
              The thought that self-actualization is a myth, or the property of
              only a few, is a lie. You are not just a mind. You are a self with
              an EGO, and that EGO knows when Service, Empathy, and Connection
              need to drive the body in one direction.
            </p>
          </div>
        )}

        {active === 'brackets' && (
          <div className="el-surface">
            <p className="el-eyebrow">02 · The brackets</p>
            <h2 className="el-h2">What, when and who, in that order</h2>
            <div className="el-grid">
              <article className="el-card">
                <h3>What</h3>
                <p>
                  An executive circle inside The Creative Nexus built around
                  clarity, craft, and accountable execution.
                </p>
              </article>
              <article className="el-card">
                <h3>When</h3>
                <p>
                  Cohort windows open intentionally. Updates are issued through
                  the ELITE desk.
                </p>
              </article>
              <article className="el-card">
                <h3>Who</h3>
                <p>
                  Builders, strategists, and leaders who let the work speak
                  first.
                </p>
              </article>
            </div>
          </div>
        )}

        {active === 'standard' && (
          <div className="el-surface el-surface--obsidian">
            <p className="el-eyebrow el-eyebrow--gold">03 · The standard</p>
            <h2 className="el-h2 el-h2--light">Seven virtues, five prohibitions</h2>
            <p className="el-p el-p--light">
              The demeanour is quiet because the work is loud. The seven virtues
              govern conduct; the five prohibitions govern the work.
            </p>
          </div>
        )}

        {active === 'contact' && (
          <div className="el-surface el-surface--teal">
            <p className="el-eyebrow el-eyebrow--light">04 · Contact</p>
            <h2 className="el-h2 el-h2--light">The ELITE desk</h2>
            <p className="el-p el-p--light">
              One desk handles applications, referrals and partnership
              questions. Write with your work, not just your interest.
            </p>
            <Link className="el-btn el-btn--gold" to="/apply">
              Go to TCN Desk
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
