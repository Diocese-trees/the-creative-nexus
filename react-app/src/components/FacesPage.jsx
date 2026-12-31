import { useState } from 'react';

const TEAM_HEROES = [
  { id: '01', name: 'Member 01', role: 'Founder & Lead', tag: 'Strategy', city: 'Karachi', shape: 'hex', bio: 'Sets direction, protects governance, and keeps the circle open.' },
  { id: '02', name: 'Member 02', role: 'Community Host', tag: 'Operations', city: 'Karachi', shape: 'arch', bio: 'Runs offline rooms and turns first visits into lasting bonds.' },
  { id: '03', name: 'Member 03', role: 'Creative Director', tag: 'Design', city: 'Karachi', shape: 'diamond', bio: 'Shapes identity systems, visuals, and the TCN brand language.' },
  { id: '04', name: 'Member 04', role: 'Story Lead', tag: 'Content', city: 'Karachi', shape: 'circle', bio: 'Turns member wins into honest stories built on empathy.' },
  { id: '05', name: 'Member 05', role: 'Web Builder', tag: 'Engineering', city: 'Karachi', shape: 'chamfer', bio: 'Builds living tools, pages, and event portals for TCN.' },
  { id: '06', name: 'Member 06', role: 'Partner Desk', tag: 'Growth', city: 'Karachi', shape: 'shield', bio: 'Connects startups, SMEs, and organizations with the network.' },
];

export default function FacesPage() {
  const [selectedId, setSelectedId] = useState(TEAM_HEROES[0].id);
  const active = TEAM_HEROES.find((h) => h.id === selectedId) || TEAM_HEROES[0];

  return (
    <section className="hs-wrap" aria-label="Meet the faces hero select">
      <div className="hs-header">
        <p className="lo-kicker">SELECT YOUR PLAYER</p>
        <h1 className="lo-display">
          <span>MEET THE</span> FACES
        </h1>
        <p className="lo-lead">The team behind The Creative Nexus. Portraits coming soon.</p>
      </div>

      <div className="hs-stage">
        <div className={`hs-portrait hs-shape--${active.shape}`}>
          <span className="hs-portrait__num">{active.id}</span>
          <small>PHOTO SOON</small>
        </div>
        <div className="hs-info">
          <p className="lo-tag">{active.tag} · {active.city}</p>
          <h2>{active.name}</h2>
          <p className="hs-role">{active.role}</p>
          <p className="hs-bio">{active.bio}</p>
          <div className="hs-stats">
            <span><strong>SLOT</strong> {active.id}</span>
            <span><strong>STATUS</strong> ACTIVE</span>
          </div>
        </div>
      </div>

      <div className="hs-roster" role="listbox" aria-label="Team roster">
        {TEAM_HEROES.map((hero) => (
          <button
            key={hero.id}
            type="button"
            role="option"
            aria-selected={hero.id === active.id}
            className={`hs-tile ${hero.id === active.id ? 'is-selected' : ''}`}
            onClick={() => setSelectedId(hero.id)}
          >
            <div className={`hs-thumb hs-shape--${hero.shape}`}>
              <span>{hero.id}</span>
            </div>
            <strong>{hero.name}</strong>
            <small>{hero.tag}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
