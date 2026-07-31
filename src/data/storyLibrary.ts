export type StoryCategory =
  | 'Cafe archives'
  | 'Dessert heritage'
  | 'Production systems'
  | 'Packaging stories';

export type StoryRecord = {
  id: string;
  title: string;
  category: StoryCategory;
  city: string;
  region: string;
  synopsis: string;
  takeaway: string;
  tags: string[];
  readingMinutes: number;
  imageId: string;
};

export const storyLibrary: StoryRecord[] = [
  {
    id: 'vienna-cafe-culture',
    title: 'Vienna Coffeehouses as Public Workspaces',
    category: 'Cafe archives',
    city: 'Vienna',
    region: 'Austria',
    synopsis:
      'A research brief on how long-form conversation, newspapers, and hospitality design turned coffeehouses into civic workrooms.',
    takeaway:
      'Great hospitality spaces keep people present longer by supporting focus, social ritual, and repeatable comfort.',
    tags: ['ritual', 'workspace', 'culture'],
    readingMinutes: 6,
    imageId: 'vienna-cafe-culture',
  },
  {
    id: 'sacher-legacy',
    title: 'Signature Desserts as Brand Systems',
    category: 'Dessert heritage',
    city: 'Vienna',
    region: 'Austria',
    synopsis:
      'How a single product became a long-term identity anchor through consistency, place, and service theatre.',
    takeaway:
      'A recognizable flagship offer can carry a brand farther than a wide but forgettable catalog.',
    tags: ['branding', 'menus', 'heritage'],
    readingMinutes: 5,
    imageId: 'sacher-legacy',
  },
  {
    id: 'venice-salon-notes',
    title: 'Salon Atmosphere and Premium Hospitality',
    category: 'Cafe archives',
    city: 'Venice',
    region: 'Italy',
    synopsis:
      'A look at how venue design, cultural adjacency, and prestige programming shape perceived quality.',
    takeaway:
      'Atmosphere works best when it supports the story of the place instead of decorating around it.',
    tags: ['design', 'premium', 'venues'],
    readingMinutes: 4,
    imageId: 'venice-salon-notes',
  },
  {
    id: 'swiss-texture-study',
    title: 'Texture Innovation in Chocolate Production',
    category: 'Production systems',
    city: 'Bern',
    region: 'Switzerland',
    synopsis:
      'An accessible production note on why process refinement can create stronger product differentiation than ingredients alone.',
    takeaway:
      'Operational improvements often become customer-facing value when they change texture, speed, or consistency.',
    tags: ['operations', 'texture', 'manufacturing'],
    readingMinutes: 7,
    imageId: 'swiss-texture-study',
  },
  {
    id: 'home-brewing-shift',
    title: 'The Home Brewing Shift',
    category: 'Production systems',
    city: 'Omegna',
    region: 'Italy',
    synopsis:
      'Why compact tools change behavior by moving premium experiences from specialist venues into everyday routines.',
    takeaway:
      'A product wins mass adoption when it compresses expertise into a repeatable habit.',
    tags: ['products', 'habits', 'consumer behavior'],
    readingMinutes: 5,
    imageId: 'home-brewing-shift',
  },
  {
    id: 'social-factory-model',
    title: 'Factory Campuses and Employer Reputation',
    category: 'Production systems',
    city: 'Birmingham',
    region: 'England',
    synopsis:
      'A management-oriented brief about housing, wellness, and environment as part of industrial brand strategy.',
    takeaway:
      'Environment design can support retention, trust, and public reputation when it is built into operations.',
    tags: ['people ops', 'reputation', 'campus'],
    readingMinutes: 6,
    imageId: 'social-factory-model',
  },
  {
    id: 'spreadable-iconography',
    title: 'From Product Format to Household Habit',
    category: 'Packaging stories',
    city: 'Alba',
    region: 'Italy',
    synopsis:
      'A concise story about how packaging, texture, and naming can reposition a food product into everyday use.',
    takeaway:
      'Behavior changes when format friction drops and recognition becomes effortless.',
    tags: ['packaging', 'naming', 'habits'],
    readingMinutes: 4,
    imageId: 'spreadable-iconography',
  },
  {
    id: 'gift-box-design',
    title: 'Protective Packaging That Sells the Product',
    category: 'Packaging stories',
    city: 'Brussels',
    region: 'Belgium',
    synopsis:
      'An example of how packaging solved a logistics problem while also improving perceived gift value.',
    takeaway:
      'Good packaging protects product quality and communicates care at the same time.',
    tags: ['packaging', 'logistics', 'retail'],
    readingMinutes: 5,
    imageId: 'gift-box-design',
  },
];

export const storyCategories: Array<StoryCategory | 'All'> = [
  'All',
  'Cafe archives',
  'Dessert heritage',
  'Production systems',
  'Packaging stories',
];
