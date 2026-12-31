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
    name: 'ELITE',
    tag: 'Invite Only',
    perks: ['Executive circle', 'Private roundtables', 'Direct desk access'],
  },
];

export const PAGES = {
  events: {
    eyebrow: 'TCN Flagship Session',
    title: 'Linked Out',
    lead: 'One room in Karachi where members meet, build, and trade real work.',
    meta: [
      { label: 'Venue', value: 'Espress Co., Gulshan-e-Iqbal, Block 3, KDA Scheme 24, Karachi' },
      { label: 'Date', value: '28 November 2026' },
      { label: 'Time', value: '11:00 AM - 4:00 PM' },
    ],
  },
  membership: {
    eyebrow: 'TCN Access',
    title: 'Membership',
    lead: 'Three tiers built for creators, strategists, and builders in Pakistan.',
  },
  elite: {
    eyebrow: 'ELITE by TCN',
    title: 'Transmorphing Minds into Self',
    lead: 'An executive circle inside The Creative Nexus.',
    cards: [
      { title: 'What', body: 'A focused circle governed under the TCN charter.' },
      { title: 'When', body: 'Cohort dates open through the TCN desk.' },
      { title: 'Who', body: 'Builders and leaders working at high accountability.' },
    ],
  },
};
