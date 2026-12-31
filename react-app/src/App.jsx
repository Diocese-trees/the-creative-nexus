import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SpotlightCard from './components/SpotlightCard.jsx';
import { PAGES } from './data/pages.js';

function HomePage() {
  const highlights = Object.entries(PAGES).slice(0, 6);
  return (
    <>
      <section className="tcn-hero">
        <p className="tcn-eyebrow">The Creative Nexus · Karachi, Pakistan</p>
        <h1 className="tcn-gradient-text">Where Creativity Is Possible.</h1>
        <p>
          A governed creative, branding, and networking ecosystem built for
          builders, strategists, and creators. Modular React + Vite foundation
          with interactive spotlight motion.
        </p>
        <div className="tcn-actions">
          <Link className="tcn-btn tcn-btn--primary" to="/contact">
            Apply for Tier 1
          </Link>
          <Link className="tcn-btn" to="/value">
            Explore Value
          </Link>
        </div>
      </section>

      <section className="tcn-grid" aria-label="Core sections">
        {highlights.map(([key, page]) => (
          <Link key={key} to={`/${key}`}>
            <SpotlightCard>
              <h2>{page.title}</h2>
              <p>{page.lead}</p>
            </SpotlightCard>
          </Link>
        ))}
      </section>
    </>
  );
}

function ContentPage({ page }) {
  return (
    <>
      <section className="tcn-hero">
        <p className="tcn-eyebrow">{page.eyebrow}</p>
        <h1 className="tcn-gradient-text">{page.title}</h1>
        <p>{page.lead}</p>
      </section>

      <section className="tcn-grid" aria-label={page.title}>
        {page.cards.map((card) => (
          <SpotlightCard key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </SpotlightCard>
        ))}
      </section>
    </>
  );
}

export default function App() {
  return (
    <div id="top">
      <Header />
      <main className="tcn-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {Object.entries(PAGES).map(([slug, page]) => (
            <Route key={slug} path={`/${slug}`} element={<ContentPage page={page} />} />
          ))}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
