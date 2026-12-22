export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  liveUrl: string;
  repoUrl?: string;
  stack: string[];
  screenshot?: {
    src: string;
    srcSet?: string;
    alt: string;
    width: number;
    height: number;
  };
  highlights: string[];
  displayDomain: string;
}

/**
 * Add a new live app by appending one object to this array.
 */
export const products: Product[] = [
  {
    id: 'learn-guitar',
    name: 'Learn Guitar',
    tagline: 'Free, offline-capable acoustic guitar learning app',
    description:
      'A mobile-first, installable offline app for learning acoustic guitar: 22 lessons across 3 levels, chord library with audio, microphone tuner, metronome, daily practice timer and progress tracking.',
    liveUrl: 'https://learn-guitar-peach.vercel.app',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Web Audio API', 'PWA'],
    screenshot: {
      src: 'images/product-learn-guitar.webp',
      alt: 'Learn Guitar mobile-first web app interface',
      width: 1200,
      height: 750,
    },
    highlights: [
      '22 lessons across 3 levels',
      'Chord library with audio & mic tuner',
      'Metronome, daily timer & progress tracking',
    ],
    displayDomain: 'learn-guitar-peach.vercel.app',
  },
  {
    id: 'textutils',
    name: 'TextUtils',
    tagline: 'Fast browser utility for everyday text cleanup and stats',
    description:
      'A text tool for case conversion, removing extra spaces, copy and clear, word and character counts, and reading time.',
    liveUrl: 'https://vermaabhay734.github.io/textutils/',
    repoUrl: 'https://github.com/vermaabhay734/textutils',
    stack: ['React', 'JavaScript'],
    screenshot: {
      src: 'images/product-textutils.webp',
      alt: 'TextUtils text conversion and word count web app interface',
      width: 1200,
      height: 750,
    },
    highlights: [
      'Case conversion & extra space cleanup',
      'One-click copy and clear controls',
      'Live word, character & reading time counts',
    ],
    displayDomain: 'vermaabhay734.github.io/textutils',
  },
];
