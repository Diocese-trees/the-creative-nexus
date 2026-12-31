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
    tag: 'Open Access',
    perks: ['Monthly Karachi meetups', 'Open critique rooms', 'Event drops'],
  },
  {
    name: 'Tier 1 Builder',
    tag: 'Curated',
    perks: ['Priority seating', 'Collab briefs', 'Public attribution'],
  },
  {
    name: 'ELITE',
    tag: 'By Invite',
    perks: ['Executive circle', 'Private roundtables', 'Direct desk access'],
  },
];

export const PAGES = {
  events: {
    eyebrow: 'Karachi Meetups',
    title: 'Linked Out',
    lead: 'Offline rooms built for real creative networking.',
    meta: [
      { label: 'Venue', value: 'Espress Co., Gulshan-e-Iqbal, Block 3, KDA Scheme 24, Karachi' },
      { label: 'Date', value: '28 November 2026' },
      { label: 'Time', value: '11:00 AM - 4:00 PM' },
    ],
  },
  membership: {
    eyebrow: 'Access',
    title: 'Membership',
    lead: 'Three tiers. Zero noise. Built for Pakistan.',
  },
  elite: {
    eyebrow: 'ELITE by TCN',
    title: 'Transmorphing Minds into Self',
    lead: 'An executive circle inside The Creative Nexus.',
    cards: [
      { title: 'What', body: 'Focused executive circle with clear governance.' },
      { title: 'When', body: 'Cohort windows announced through the TCN desk.' },
      { title: 'Who', body: 'Builders and leaders ready for high-accountability craft.' },
    ],
  },
};
