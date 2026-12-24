export const PROFILE = {
  firstName: 'POOJA',
  lastName: 'SANJYAL.',
  fullName: 'Pooja Sanjyal',
  title: 'Student',
  location: 'Japan',
  education: 'First-year college student',
  email: 'Sanjyalpuja9@gmail.com',
  concept: 'YUME (夢)',
  conceptMeaning: 'Dream',
  japaneseSubtitle: '私の物語',
  japaneseSubtitleMeaning: 'My Story',
  tagline: 'A journey of becoming.',
  supportingText: 'Learning, discovering and finding my own way.',
  aboutParagraphs: [
    "Hello! I'm Pooja Sanjyal, a college student currently living in Japan and beginning my first year of college.",
    'I enjoy discovering new things, learning new skills, and exploring opportunities that help me grow both personally and academically.',
    'Living in Japan has given me the opportunity to experience a different culture, embrace new challenges, and broaden my perspective.',
    "I'm passionate about learning, personal development, and creating a future filled with meaningful experiences.",
    'This portfolio is a little space where I share my journey, interests, and aspirations.',
  ],
} as const;

export const MEDIA_ASSETS = {
  heroTwilight: '/src/assets/images/hero_japan_twilight_1798122370408.jpg',
  aboutShoji: '/src/assets/images/about_editorial_window_1798122368855.jpg',
  kyotoStreet: '/src/assets/images/gallery_kyoto_street_1798122369822.jpg',
  mossArchitecture: '/src/assets/images/gallery_moss_architecture_1798122371317.jpg',
  autumnRailway: '/src/assets/images/gallery_autumn_seasons_1798122372056.jpg',
  morningMoment: '/src/assets/images/gallery_morning_moment_1798122368598.jpg',
} as const;

export type GalleryCategory = 'All' | 'Streets' | 'Architecture' | 'Seasons' | 'Travel' | 'Moments';

export interface GalleryPlate {
  id: string;
  index: string;
  title: string;
  japanese: string;
  category: Exclude<GalleryCategory, 'All'>;
  locationLabel: string;
  moodNote: string;
  image: string;
  alt: string;
  aspectClass: string;
  gridSpanClass: string;
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'kyoto-rain',
    index: '01',
    title: 'After the Evening Rain',
    japanese: '雨上がり',
    category: 'Streets',
    locationLabel: 'Historic street · Blue hour',
    moodNote: 'Quiet cobblestones catching lantern warmth beneath wooden eaves just after dusk.',
    image: MEDIA_ASSETS.kyotoStreet,
    alt: 'Traditional dark timber Japanese street at blue hour with wet cobblestones, paper lanterns, and a vermilion noren curtain',
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'autumn-line',
    index: '02',
    title: 'Tracks Into Morning Mist',
    japanese: '秋旅',
    category: 'Seasons',
    locationLabel: 'Autumn foliage · Countryside',
    moodNote: 'Crimson maples and pale haze framing a quiet rail curving toward what comes next.',
    image: MEDIA_ASSETS.autumnRailway,
    alt: 'Rural Japanese railway track curving into misty golden morning light flanked by red autumn maple leaves',
    aspectClass: 'aspect-[16/9]',
    gridSpanClass: 'md:col-span-7',
  },
  {
    id: 'moss-pavilion',
    index: '03',
    title: 'Cedar, Stone & Still Water',
    japanese: '静寂の建築',
    category: 'Architecture',
    locationLabel: 'Pavilion · Moss garden',
    moodNote: 'Where crisp concrete lines soften beside dark water reflections and overcast light.',
    image: MEDIA_ASSETS.mossArchitecture,
    alt: 'Minimalist Japanese cedar and concrete pavilion overlooking a dark reflecting pond and moss-covered garden stones',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-4',
  },
  {
    id: 'morning-journal',
    index: '04',
    title: 'First Light & Linen Pages',
    japanese: '朝の記録',
    category: 'Moments',
    locationLabel: 'Everyday stillness · Morning',
    moodNote: 'A warm ceramic cup, an open notebook, and a window looking over waking rooftops.',
    image: MEDIA_ASSETS.morningMoment,
    alt: 'Handmade dark ceramic teacup and cream linen-bound journal beside a sunlit Japanese window overlooking rooftops',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-3',
  },
  {
    id: 'dusk-valley',
    index: '05',
    title: 'Lanterns Toward the Ridge',
    japanese: '夕暮れの旅',
    category: 'Travel',
    locationLabel: 'Hillside town · Twilight',
    moodNote: 'Layered dark rooftops and a distant vermilion gate resting beneath quiet mountain mist.',
    image: MEDIA_ASSETS.heroTwilight,
    alt: 'Japanese hillside town at twilight overlooking misty mountains and a softly glowing vermilion torii gate',
    aspectClass: 'aspect-[16/9]',
    gridSpanClass: 'md:col-span-7',
  },
  {
    id: 'shoji-light',
    index: '06',
    title: 'Paper Shadows at Four',
    japanese: '光と影',
    category: 'Moments',
    locationLabel: 'Interior light · Afternoon',
    moodNote: 'A single branch in stoneware casting delicate geometry across warm paper screens.',
    image: MEDIA_ASSETS.aboutShoji,
    alt: 'Sunlit Japanese shoji paper screen casting diagonal shadows beside a stoneware vase with a slender green branch',
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5',
  },
];

export interface EducationDetails {
  collegeName: string;
  courseName: string;
  academicFocus: string;
}

export const DEFAULT_EDUCATION_DETAILS: EducationDetails = {
  collegeName: '',
  courseName: '',
  academicFocus: '',
};

export interface TimelineChapter {
  id: string;
  numeral: string;
  jpNumeral: string;
  periodLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  editable?: boolean;
}

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'living-in-japan',
    numeral: '01',
    jpNumeral: '一',
    periodLabel: 'Present chapter',
    title: 'Currently Living in Japan',
    subtitle: 'Culture · Perspective · Everyday Discovery',
    description:
      'Stepping into daily life in Japan has opened space to experience a new culture firsthand, welcome unfamiliar challenges, and see the world with greater curiosity.',
    highlights: [
      'Experiencing Japanese culture and everyday traditions',
      'Embracing new challenges with openness and patience',
      'Broadening perspective through living in a new environment',
    ],
  },
  {
    id: 'first-year-college',
    numeral: '02',
    jpNumeral: '二',
    periodLabel: 'Current milestone',
    title: 'First Year of College',
    subtitle: 'College & Course · Placeholder details',
    description:
      'Beginning the first year of college marks an exciting new chapter of personal and academic growth. Specific institution and course details are intentionally left blank until ready to share.',
    highlights: [
      'College name: awaiting personal update',
      'Course or program: awaiting personal update',
      'Building foundations for future learning',
    ],
    editable: true,
  },
  {
    id: 'ongoing-journey',
    numeral: '03',
    jpNumeral: '三',
    periodLabel: 'Looking ahead',
    title: 'Ongoing Academic Journey',
    subtitle: 'Curiosity · Growth · Next Chapter',
    description:
      'This space evolves slowly alongside each semester—collecting new skills, thoughtful reflections, and meaningful experiences as they unfold.',
    highlights: [
      'Discovering new interests and developing practical skills',
      'Growing personally and academically step by step',
      'Creating a future shaped by meaningful experiences',
    ],
  },
];

export type MotifType = 'hanko' | 'horizon' | 'shoji' | 'leaf' | 'crescent' | 'crane';

export interface InterestCardData {
  id: string;
  index: string;
  jpLabel: string;
  title: string;
  category: string;
  note: string;
  motif: MotifType;
  accentHex: string;
  isCustomized?: boolean;
}

export const DEFAULT_INTEREST_CARDS: InterestCardData[] = [
  {
    id: 'interest-01',
    index: '01',
    jpLabel: '趣味',
    title: 'Hobby Placeholder',
    category: 'Editable space',
    note: 'Add a favorite pastime, creative activity, or quiet ritual you enjoy.',
    motif: 'hanko',
    accentHex: '#C74335',
  },
  {
    id: 'interest-02',
    index: '02',
    jpLabel: '学び',
    title: 'Curiosity Placeholder',
    category: 'Editable space',
    note: 'Share a topic, language, or skill you feel drawn to explore next.',
    motif: 'shoji',
    accentHex: '#171719',
  },
  {
    id: 'interest-03',
    index: '03',
    jpLabel: '記憶',
    title: 'Inspiration Placeholder',
    category: 'Editable space',
    note: 'Note a film, book, song, or visual atmosphere that stays with you.',
    motif: 'crescent',
    accentHex: '#B8A078',
  },
  {
    id: 'interest-04',
    index: '04',
    jpLabel: '旅路',
    title: 'Places Placeholder',
    category: 'Editable space',
    note: 'Record a neighborhood, season, or dream destination in Japan or beyond.',
    motif: 'horizon',
    accentHex: '#89978A',
  },
  {
    id: 'interest-05',
    index: '05',
    jpLabel: '日常',
    title: 'Everyday Joy Placeholder',
    category: 'Editable space',
    note: 'Capture the small daily moments that bring calm, comfort, or energy.',
    motif: 'leaf',
    accentHex: '#89978A',
  },
  {
    id: 'interest-06',
    index: '06',
    jpLabel: '未来',
    title: 'Aspiration Placeholder',
    category: 'Editable space',
    note: 'Write a gentle intention or personal goal for the chapters ahead.',
    motif: 'crane',
    accentHex: '#C74335',
  },
];
