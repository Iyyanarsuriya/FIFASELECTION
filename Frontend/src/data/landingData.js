export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
];

export const ROLES = [
  {
    id: 'lead-scout',
    label: 'Lead Scout',
    workspaceTitle: 'Lead Scout workspace',
    workspaceDescription:
      'Discover athletes, build a shortlist, keep scouting notes and invite players to trials.',
    permissions: [
      'View verified athlete profiles & full match analytics',
      'Create and manage regional scouting shortlists',
      'Add private scouting notes & invite players to trials',
    ],
  },
  {
    id: 'club-coach',
    label: 'Club Coach',
    workspaceTitle: 'Club Coach workspace',
    workspaceDescription:
      'Review shortlisted prospects, evaluate tactical fit and schedule squad assessment sessions.',
    permissions: [
      'Inspect tactical fit reports and highlight reels',
      'Request trial invitations via Lead Scout',
      'Comment on shortlisted athlete evaluations',
    ],
  },
  {
    id: 'talent-director',
    label: 'Talent Director',
    workspaceTitle: 'Talent Director workspace',
    workspaceDescription:
      'Oversee global scouting pipelines, approve international trials and track recruitment KPIs.',
    permissions: [
      'Full access across all football leagues and 16 countries',
      'Approve Northbank FC & partner club trial budgets',
      'Manage scout permissions and verification standards',
    ],
  },
];

export const HERO_STATS = [
  { value: '128', label: 'Players' },
  { value: '95', label: 'Verified Profiles' },
  { value: '8', label: 'Match Reels' },
  { value: '4', label: 'Active Trials' },
];

export const FEATURED_ATHLETE = {
  initials: 'KM',
  name: 'Kwame Mensah',
  meta: 'Football · Striker · Accra',
  status: 'Verified',
  bannerImage: '/images/hero-banner.jpg',
};

export const UPCOMING_TRIAL = {
  eyebrow: 'UPCOMING TRIAL · NORTHBANK FC',
  details: 'London, UK · 12 Jan 2027',
};

export const HIGHLIGHT_VIDEOS = [
  {
    id: 'dribbling',
    title: 'One-on-one dribbling',
    athlete: 'Kwame Mensah',
    meta: 'Striker · Ghana',
    thumbnail: '/images/thumb-dribbling.jpg',
    duration: '01:42',
    summary:
      'Close-control 1v1 take-ons along the right touchline and inside-box acceleration clips from Accra regional qualifiers.',
  },
  {
    id: 'passing',
    title: 'Line-breaking through balls',
    athlete: 'Mateo Silva',
    meta: 'Central Midfielder · Brazil',
    thumbnail: '/images/thumb-passing.jpg',
    duration: '02:15',
    summary:
      'Progressive central passing, half-turn ball reception under pressure, and final-third key passes from U21 league fixtures.',
  },
  {
    id: 'finishing',
    title: 'Cut-inside & finishing drills',
    athlete: 'Lucas Bernard',
    meta: 'Right Winger · France',
    thumbnail: '/images/thumb-finishing.jpg',
    duration: '01:34',
    summary:
      'First-touch curlers into the far corner, weak-foot volleys, and transition sprint finishing inside the penalty area.',
  },
];
