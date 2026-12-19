import scoutShot from '../../images/Scout Tool SS.png';

export const projects = [
  {
    id: 'growthos',
    name: 'growthos',
    tagline: 'a growth operations platform i built to help turn company research into clearer growth opportunities and experiments.',
    tech: ['next.js', 'fastapi', 'supabase', 'applied ai'],
    links: [
      { label: 'live application', href: 'https://growthos-woad.vercel.app/' },
      { label: 'github', href: 'https://github.com/jaideeprajdutta/growthos' },
    ],
    image: null,
    sections: [
      {
        heading: 'what it does',
        body: `it takes a company from research to execution without losing the evidence in between. every opportunity, experiment and task stays tied to the research that justified it.`,
      },
      {
        heading: 'the loop',
        bullets: [
          'research companies and collect supporting evidence.',
          "understand what's happening in a business.",
          'identify bottlenecks and growth opportunities.',
          'prioritise opportunities based on evidence.',
          'plan and track experiments.',
          'follow execution and measure outcomes.',
          'keep learnings connected to the next round of research.',
        ],
      },
      {
        heading: 'the workflow',
        body: `research → understand → diagnose → prioritise → experiment → execute → measure → learn.`,
      },
      {
        heading: 'what i worked on',
        body: `i designed and built it as a company-scoped system: the research and diagnostics pipeline, the data model behind it, and the interface that keeps the whole chain connected. the live app is the best place to see it.`,
      },
    ],
  },
  {
    id: 'indenture',
    name: 'indenture',
    tagline: 'a private-credit pipeline and workflow application.',
    tech: ['typescript', 'next.js', 'python', 'supabase'],
    links: [
      { label: 'live application', href: 'https://indenture-snowy.vercel.app' },
      { label: 'github', href: 'https://github.com/jaideeprajdutta/Indenture' },
    ],
    image: null,
    sections: [
      {
        heading: 'what it is',
        body: `it's intended to help organise and manage private-credit deal workflows - intake, evaluation, review and handoff in one place instead of five.`,
      },
      {
        heading: "what's actually in it",
        bullets: [
          'structured intake of opportunities, from a webhook or manual entry.',
          'deterministic mandate checks - ebitda, leverage, geography, deal size, industry.',
          'ai-assisted qualitative evaluation that recommends advance, hold, nurture or reject, with written evidence and a suggested next action.',
          'human review - a person confirms or overrides the recommendation.',
          'company enrichment (website, revenue, headcount), with the checks re-run on the fuller picture.',
          'crm handoff with a recorded status and an error trail.',
          'pipeline views and analytics for what is awaiting review, stuck or failed.',
        ],
      },
      {
        heading: 'what it does not do',
        body: `it doesn't generate legal agreements, handle compliance, or automate financial decisions. the human still makes the call - the app just makes the call easier to defend.`,
      },
    ],
  },
  {
    id: 'scout',
    name: 'scout',
    tagline: 'passive recon and basic takeover checks in a cli.',
    tech: ['python', 'cli', 'security'],
    links: [
      { label: 'github', href: 'https://github.com/jaideeprajdutta/Scout-Tool' },
    ],
    image: scoutShot,
    imageCaption: 'scout doing its thing in a terminal',
    sections: [
      {
        heading: 'what it does',
        bullets: [
          'subdomain enumeration using crt.sh and common wordlists.',
          'wildcard detection.',
          'cname resolution.',
          'basic http probing.',
          'detection of potential subdomain takeover risks.',
          'output in json, csv and markdown.',
        ],
      },
      {
        heading: 'what i built',
        body: `the python cli and the scan pipeline behind it, packaged so it installs as a command (\`scout --help\`). it takes a custom wordlist and a thread count, so you can trade speed for politeness.`,
      },
    ],
  },
  {
    id: 'cbitupdates',
    name: 'cbit updates',
    tagline: 'a campus updates and notification platform i built and deployed for the cbit student community.',
    tech: ['python', 'flask', 'react', 'tailwind'],
    links: [],
    image: null,
    sections: [
      {
        heading: 'what it is',
        bullets: [
          'designed to make important campus updates easier to access in one place.',
          'built with a target audience of approximately 7,000 students.',
          "worked on notification flows and the platform's delivery experience.",
          'beautifulsoup scraping with file-based change detection, a flask api wired to smtp, and a react dashboard for filtering and search.',
        ],
      },
      {
        heading: 'the honest part',
        body: `actual usage was limited, and the service is currently affected by email and whatsapp messaging infrastructure costs. i'm not going to pretend it became a widely adopted platform. it was a real build with real constraints, and running something other people could depend on taught me more than another side project would have.`,
      },
    ],
  },
  {
    id: 'socanalyst',
    name: 'ai-based-junior-socanalyst',
    tagline: 'a local network monitor that triages alerts with ai.',
    tech: ['python', 'tshark', 'airia ai'],
    links: [
      { label: 'github', href: 'https://github.com/jaideeprajdutta/AI-Based-Junior-SOCAnalyst' },
    ],
    image: null,
    sections: [
      {
        heading: 'in plain english',
        body: `it watches local network traffic, spots suspicious patterns - specifically icmp flood behaviour above a configurable threshold - and writes a json alert. then it hands that alert to an ai engine (airia) for triage, so a human gets a summary instead of a wall of packets.`,
      },
      {
        heading: 'what the ai adds',
        bullets: [
          'an executive summary of what happened.',
          'risk scoring.',
          'mitre att&ck mapping.',
          'mitigation strategy suggestions.',
        ],
      },
      {
        heading: "how it's built",
        body: `python and tshark for capture and threshold rules, with the analysis pipeline split into an analyzer and the ai integration. it's a local lab tool, not a production soc - and i'm not claiming detection performance i haven't measured.`,
      },
    ],
  },
  {
    id: 'bharatpro',
    name: 'bharat pro',
    tagline: 'a service discovery platform.',
    tech: ['react', 'fastapi', 'sqlite', 'whisper', 'sentence-transformers'],
    links: [
      { label: 'github', href: 'https://github.com/jaideeprajdutta/Bharat-Pro' },
    ],
    image: null,
    sections: [
      {
        heading: 'what it does',
        bullets: [
          'helps people discover relevant services.',
          'uses semantic search - queries are turned into embeddings and matched against worker profiles - so it beats basic keyword matching.',
          'includes voice interactions.',
        ],
      },
      {
        heading: "what's actually in the implementation",
        bullets: [
          'customer flow: search, booking, order tracking and trust reviews.',
          'worker flow: dashboard, jobs, earnings and profile registration.',
          'worker voice commands: the browser records audio, whisper transcribes it, and the text maps to intents.',
          'fastapi + sqlite backend, with a react + tailwind frontend.',
        ],
      },
      {
        heading: 'context',
        body: `built for the ai4impact hackathon / project showcase.`,
      },
    ],
  },
];
