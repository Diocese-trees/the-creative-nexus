export const ACTIVITIES = [
  'Welcome & Introduction',
  'Creative Activities',
  'Content Creation',
  'Meeting New People',
  'LinkedOut Networking',
  'Board Games',
];

export const MEMBERSHIP_TIERS = [
  {
    name: 'Community',
    tag: 'Open',
    perks: ['Monthly Karachi sessions', 'Open critique rooms', 'First access to drops'],
  },
  {
    name: 'Tier 1 Builder',
    tag: 'Curated',
    perks: ['Priority seating', 'Project briefs', 'Documented credit'],
  },
  {
    name: 'Partners',
    tag: 'Collaboration',
    perks: ['Studio co-production', 'Event hosting', 'Talent pipeline'],
  },
];

/* Single object to swap out whenever a new unlisted event goes live */
export const CURRENT_EVENT = {
  eyebrow: 'TCN Private Event Drop',
  title: 'Linked Out',
  date: '28 November 2026',
  day: 'Saturday',
  time: '11:00 AM - 4:00 PM',
  venue: 'Espress Co., Gulshan-e-Iqbal, Block 3, KDA Scheme 24, Karachi',
  summary: 'An offline creative session hosted by The Creative Nexus. Limited seats.',
  promo: 'DM Linked Out to TCN on Instagram after reserving your spot.',
};

export const PAGES = {
  value: {
    eyebrow: 'TCN Standards',
    title: 'Value',
    lead: 'Zero fluff. Verified craft. Transparent attribution.',
    cards: [
      { title: 'Verified Craft', body: 'Work is judged on clarity, execution, and real output.' },
      { title: 'Attribution', body: 'Every contributor receives documented credit under the charter.' },
      { title: 'Governance', body: 'Decisions and standards stay open and reviewable.' },
    ],
  },
  events: {
    eyebrow: 'TCN Flagship Session',
    title: 'Linked Out',
    lead: 'One room in Karachi where members meet, build, and trade real work.',
    meta: [
      { label: 'Venue', value: CURRENT_EVENT.venue },
      { label: 'Date', value: CURRENT_EVENT.date },
      { label: 'Time', value: CURRENT_EVENT.time },
    ],
  },
  members: {
    eyebrow: 'TCN Network',
    title: 'Members',
    lead: 'A governed builder network anchored in Karachi with national reach.',
    cards: [
      { title: 'Tier 1 Builders', body: 'Core contributors actively shipping and mentoring.' },
      { title: 'Collaborators', body: 'Specialists joining project-specific briefs.' },
      { title: 'Community', body: 'Creators attending open sessions and critiques.' },
    ],
  },
  partners: {
    eyebrow: 'TCN Collaborations',
    title: 'Partners',
    lead: 'Long-term collaborations built on clear scope and documented output.',
    cards: [
      { title: 'Studio Partners', body: 'Co-producing creative and technical work.' },
      { title: 'Venue Allies', body: 'Hosting Karachi meetups and build sprints.' },
      { title: 'Community Allies', body: 'Sharing talent pipelines and open resources.' },
    ],
  },
  about: {
    eyebrow: 'About TCN',
    title: 'The Creative Nexus',
    lead: 'Where creativity is possible. Built in Karachi for Pakistan.',
    cards: [
      { title: 'Origin', body: 'A governed creative, branding, and networking ecosystem.' },
      { title: 'Charter', body: 'Policies and standards live openly in governance docs.' },
      { title: 'Direction', body: 'Offline-first rooms backed by living web tooling.' },
    ],
  },
};
