import scoutShot from '../../images/Scout Tool SS.png';
import peerMartShot from '../../images/Peer Mart SS.png';
import homeWorthShot from '../../images/HomeWorth AI SS.jpg';

export const projects = [
  {
    id: 'growthos',
    name: 'GrowthOS',
    tagline: 'An AI Growth Operating System for digital-first businesses.',
    tech: ['Python', 'AI', 'Growth'],
    links: [
      { label: 'Live site', href: 'https://growthos-woad.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/growthos' },
    ],
    image: null,
    sections: [
      {
        heading: 'What it is',
        body: `GrowthOS is my attempt to treat growth like an operating system instead of a pile of one-off experiments - channels, signals, experiments and the reasoning behind them, all in one place. It's built in Python and lives on Vercel.`,
      },
      {
        heading: 'Why I built it',
        body: `Because I kept running the same loop by hand: try something, squint at the numbers, forget why I tried it, repeat. GrowthOS is the home for that loop that I wished existed.`,
      },
    ],
  },
  {
    id: 'indenture',
    name: 'Indenture',
    tagline: 'Hybrid deterministic-semantic deal triage daemon.',
    tech: ['TypeScript', 'LLM', 'Fintech'],
    links: [
      { label: 'Live site', href: 'https://indenture-snowy.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/Indenture' },
    ],
    image: null,
    sections: [
      {
        heading: 'What it is',
        body: `A deal-triage daemon for private credit origination: an event-driven pipeline does the routing, and an LLM state machine handles the parts where a number can't decide.`,
      },
      {
        heading: 'The idea',
        body: `Keep the deterministic bits deterministic and save the model for the fuzzy judgment calls. It's a TypeScript project with a live demo, and the README is the honest version.`,
      },
    ],
  },
  {
    id: 'cbitupdates',
    name: 'CBIT Updates',
    tagline: 'Never miss a college notice again.',
    tech: ['Python', 'Flask', 'React', 'BeautifulSoup'],
    links: [],
    image: null,
    sections: [
      {
        heading: 'What it does',
        body: `A scraper watches the college site for changes, a Flask API fires SMTP notifications, and a React dashboard lets you filter and search everything. At its peak it was pushing updates to 7,000+ users.`,
      },
      {
        heading: 'What was hard',
        body: `Scraping is easy. Change detection is not - one noisy diff and you spam thousands of people. Getting that pipeline quiet enough to trust was the whole game.`,
      },
    ],
  },
  {
    id: 'scout',
    name: 'SCOUT',
    tagline: 'Passive recon + basic takeover checks, in a CLI.',
    tech: ['Python', 'Security', 'CLI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/Scout-Tool' },
    ],
    image: scoutShot,
    imageCaption: 'SCOUT doing its thing',
    sections: [
      {
        heading: 'What it does',
        body: `A Python tool that does the repetitive security homework: crt.sh scraping, DNS lookups, CNAME resolution, wildcard detection and HTTP probing - with JSON, CSV and Markdown exports for the report you inevitably have to write.`,
      },
      {
        heading: 'What was hard',
        body: `Speed. Sequential recon feels like watching paint dry, so I threaded the scans - the resume math says 40-50% faster, and it felt like more.`,
      },
    ],
  },
  {
    id: 'peermart',
    name: 'PeerMart',
    tagline: 'A peer-to-peer exchange platform for educational institutions.',
    tech: ['React', 'Node.js', 'MongoDB'],
    links: [
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/Peer-Mart' },
    ],
    image: peerMartShot,
    imageCaption: 'PeerMart marketplace',
    sections: [
      {
        heading: 'What it does',
        body: `Students list things they want to trade, browse what others have, and negotiate - built as a full-stack marketplace with authentication, listings and the beginnings of real-time chat.`,
      },
      {
        heading: 'What was hard',
        body: `The API surface: auth, products, messaging, transactions. Fifteen-ish endpoints later I understood why people say the backend is where the real product hides.`,
      },
    ],
  },
  {
    id: 'homeworth',
    name: 'HomeWorth AI',
    tagline: 'An AI real estate price predictor for California housing.',
    tech: ['Python', 'Machine Learning'],
    links: [
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/HomeWorth-AI' },
    ],
    image: homeWorthShot,
    imageCaption: 'HomeWorth AI model output',
    sections: [
      {
        heading: 'What it does',
        body: `A regression model that estimates property prices from features like square footage, location and amenities - my first proper ML project, complete with preprocessing pipelines and SHAP-based explainability so the predictions weren't a black box.`,
      },
    ],
  },
  {
    id: 'impactops',
    name: 'ImpactOps',
    tagline: 'AI-powered backlog prioritization for product teams.',
    tech: ['Python', 'AI', 'Stripe'],
    links: [
      { label: 'GitHub', href: 'https://github.com/jaideeprajdutta/ImpactOps' },
    ],
    image: null,
    sections: [
      {
        heading: 'What it is',
        body: `A small engine that links support tickets with Stripe MRR, so a team can see which issues are actually costing money instead of just being loud.`,
      },
    ],
  },
];
