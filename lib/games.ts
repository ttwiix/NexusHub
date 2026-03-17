export interface Game {
  id: string;
  title: string;
  category: string;
  tags: string[];
  thumb: string;
  color: string;
  // Interstellar network path — loaded via the proxy iframe
  path: string;
  featured?: boolean;
  hot?: boolean;
  isNew?: boolean;
}

// Interstellar network base — swap to your self-hosted instance or use the CDN
export const INTERSTELLAR_BASE = 'https://interstellar-cdn.pages.dev';

// Shuttle/UV base for bare-minimum proxy
export const SHUTTLE_BASE = 'https://shuttle.pages.dev';

export const GAMES: Game[] = [
  // ── Action / Shooter ──────────────────────────────────────────────────
  {
    id: 'slope',
    title: 'Slope',
    category: 'Action',
    tags: ['endless', 'reflex', 'classic'],
    thumb: 'https://img.itch.zone/aW1nLzEwNjE1MDYzLnBuZw==/315x250%23c/4XLZQB.png',
    color: '#00d4ff',
    path: '/games/slope/',
    featured: true,
    hot: true,
  },
  {
    id: '1v1-lol',
    title: '1v1.LOL',
    category: 'Shooter',
    tags: ['battle', 'build', 'pvp'],
    thumb: 'https://img.gamedistribution.com/1a4c68dcef244b4da99a838b2a2f7a87-512x384.jpeg',
    color: '#7c3aed',
    path: '/games/1v1-lol/',
    featured: true,
    hot: true,
  },
  {
    id: 'smash-karts',
    title: 'Smash Karts',
    category: 'Racing',
    tags: ['karts', 'multiplayer', 'battle'],
    thumb: 'https://img.gamedistribution.com/5cbc3571dc734c5b9a3e4c8c5e3c0a21-512x384.jpeg',
    color: '#f59e0b',
    path: '/games/smash-karts/',
    hot: true,
  },
  {
    id: 'retro-bowl',
    title: 'Retro Bowl',
    category: 'Sports',
    tags: ['football', 'retro', 'strategy'],
    thumb: 'https://img.gamedistribution.com/09c49beb9f6b43e0b22a2a2dcd80cfea-512x384.jpeg',
    color: '#10b981',
    path: '/games/retro-bowl/',
    featured: true,
  },
  {
    id: 'basketball-stars',
    title: 'Basketball Stars',
    category: 'Sports',
    tags: ['basketball', 'pvp', 'arcade'],
    thumb: 'https://img.gamedistribution.com/6cb7bde5de844f90a33f3ec05bfbc9e5-512x384.jpeg',
    color: '#f97316',
    path: '/games/basketball-stars/',
  },
  {
    id: 'cookie-clicker',
    title: 'Cookie Clicker',
    category: 'Idle',
    tags: ['clicker', 'idle', 'classic'],
    thumb: 'https://img.itch.zone/aW1nLzIwNDMwMDMucG5n/315x250%23c/YMvS%2FR.png',
    color: '#d97706',
    path: '/games/cookie-clicker/',
    featured: true,
  },
  {
    id: 'moto-x3m',
    title: 'Moto X3M',
    category: 'Racing',
    tags: ['bike', 'stunt', 'physics'],
    thumb: 'https://img.gamedistribution.com/d0ea660f5d0447c0af3b7ec80a9f2d31-512x384.jpeg',
    color: '#ef4444',
    path: '/games/moto-x3m/',
    hot: true,
  },
  {
    id: 'run-3',
    title: 'Run 3',
    category: 'Action',
    tags: ['endless', 'runner', 'space'],
    thumb: 'https://img.gamedistribution.com/4ede577d23f045b49ff48b8a7440edd5-512x384.jpeg',
    color: '#8b5cf6',
    path: '/games/run-3/',
    featured: true,
  },
  {
    id: 'drift-hunters',
    title: 'Drift Hunters',
    category: 'Racing',
    tags: ['drift', 'cars', '3d'],
    thumb: 'https://img.gamedistribution.com/ee45c7a1b5e34879a3c5e4cd7e0fcc68-512x384.jpeg',
    color: '#ec4899',
    path: '/games/drift-hunters/',
    isNew: true,
  },
  {
    id: 'paper-io-2',
    title: 'Paper.io 2',
    category: 'Strategy',
    tags: ['territory', 'multiplayer', 'io'],
    thumb: 'https://img.gamedistribution.com/1e0dbae9e30244d3b4bc8eafe1e8e8c0-512x384.jpeg',
    color: '#06b6d4',
    path: '/games/paper-io-2/',
  },
  {
    id: 'minecraft-classic',
    title: 'Minecraft Classic',
    category: 'Sandbox',
    tags: ['build', 'creative', 'classic'],
    thumb: 'https://img.gamedistribution.com/a6f3d94c71a041ee837a3cd35f70e5ce-512x384.jpeg',
    color: '#65a30d',
    path: '/games/minecraft-classic/',
    featured: true,
    hot: true,
  },
  {
    id: 'among-us-online',
    title: 'Among Us Online',
    category: 'Multiplayer',
    tags: ['social', 'deception', 'online'],
    thumb: 'https://img.gamedistribution.com/65b3e5d4c4114c9687cc7f6e7a7e1e3e-512x384.jpeg',
    color: '#a855f7',
    path: '/games/among-us-online/',
    isNew: true,
  },
  {
    id: 'five-nights',
    title: 'Five Nights Simulator',
    category: 'Horror',
    tags: ['horror', 'survival', 'strategy'],
    thumb: 'https://img.gamedistribution.com/a0b9ec1dddb14e1494d4b76c9d90bfc6-512x384.jpeg',
    color: '#7f1d1d',
    path: '/games/five-nights/',
  },
  {
    id: 'subway-surfers',
    title: 'Subway Surfers',
    category: 'Action',
    tags: ['endless', 'runner', 'mobile'],
    thumb: 'https://img.gamedistribution.com/78bc59b9a4c04b4e8d879b7490f2fb69-512x384.jpeg',
    color: '#eab308',
    path: '/games/subway-surfers/',
    hot: true,
  },
  {
    id: 'shell-shockers',
    title: 'Shell Shockers',
    category: 'Shooter',
    tags: ['fps', 'eggs', 'multiplayer'],
    thumb: 'https://img.gamedistribution.com/c3e5a0d6c5e14a2f8fc12e4f6c3b5a0d-512x384.jpeg',
    color: '#f59e0b',
    path: '/games/shell-shockers/',
    hot: true,
  },
  {
    id: 'agar-io',
    title: 'Agar.io',
    category: 'Multiplayer',
    tags: ['io', 'eat', 'grow'],
    thumb: 'https://img.gamedistribution.com/1e29e234fec44e469d73e7c9b9e20e61-512x384.jpeg',
    color: '#84cc16',
    path: '/games/agar-io/',
  },
];

export const CATEGORIES = ['All', 'Featured', 'Action', 'Shooter', 'Racing', 'Sports', 'Strategy', 'Idle', 'Sandbox', 'Multiplayer', 'Horror'];
