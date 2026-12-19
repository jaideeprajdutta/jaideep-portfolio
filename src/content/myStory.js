import { profile } from './profile';

export const storyChapters = [
  {
    title: 'Where It Started',
    body: `I was the kid who took things apart and then had to explain why there were extra screws on the table. Around 15 I found the internet's back door - the "view source" button - and that was it. I started with Wix and Webflow, made a few Amazon affiliate sites, tried my hand at high-ticket sales, and somehow made about $200 from ClickBank commissions. None of it was glamorous. All of it was fun. I learned more from one broken landing page than from a hundred tutorials.`,
  },
  {
    title: 'Getting Into Technology',
    body: `Eventually tinkering turned into something I wanted to do properly, so I went all in on Computer Science at Chaitanya Bharathi Institute of Technology (CBIT) in Hyderabad. Expected graduation: 2027. Somewhere between data structures at 2 a.m. and my first real Linux install, the hobby became the plan. The security side pulled me in hard - I like knowing how things break, because that's when you actually understand how they work.`,
  },
  {
    title: 'Working With Startups',
    body: `The startup bug got me early. At Celume Studios, an AR/VR and immersive tech startup in Hyderabad, I interned on the product side - React UI work, REST APIs, database models, agile sprints - and because the team was small I also sat in on client conversations and helped around CallNova, their AI voice assistant. Later I did a cybersecurity internship at Oasis Infobyte: scanning networks, tightening firewall rules, and writing threats up in plain English. Both taught me the same lesson from opposite directions - ship something, then make it safe.`,
  },
  {
    title: "Things I've Built",
    body: `Most of what I know came from building things nobody asked for. SCOUT, a recon CLI that does the boring security homework for you. CBIT Updates, a notification system that scrapes college updates and mails them out. PeerMart, a marketplace where students trade stuff with each other. HomeWorth AI, my first honest attempt at machine learning. And more recently GrowthOS and Indenture - one for growth, one for the messy business of triaging deals. Some are polished. Some are held together by hope and a README.`,
  },
  {
    title: 'Product & Growth',
    body: `Somewhere along the way I realized distribution is half the product. That sent me down the growth rabbit hole - the GTM Operations Lab, Signalbase, an Agentcard growth campaign, affiliate experiments before that. I'm not a "growth hacker". I just got tired of building things and watching nobody use them. GrowthOS is me trying to put that thinking into a system instead of a pile of notes.`,
  },
  {
    title: "What I'm Exploring Now",
    body: `Right now I'm bouncing between three playgrounds: AI agents (LLM workflows, RAG, MCP - the Agent-Foundry stuff), security research (browser fingerprinting, CTFs, anything that makes a network cough up a secret), and the product/growth overlap where a tiny tool saves someone an hour. I don't know which one wins. I'm having too much fun to pick.`,
  },
];

export const storyLinks = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'GrowthOS', href: 'https://growthos-woad.vercel.app' },
  { label: 'Indenture', href: 'https://indenture-snowy.vercel.app' },
];

export const timeline = [
  { when: 'Around 15', title: 'First websites', body: 'Wix, Webflow, Amazon affiliate pages, high-ticket sales experiments, and about $200 of ClickBank commissions.' },
  { when: '2023', title: 'CBIT, Hyderabad', body: 'Started Computer Science at Chaitanya Bharathi Institute of Technology. Expected graduation 2027.' },
  { when: 'Jun - Aug 2025', title: 'Celume Studios', body: 'Full Stack Developer Intern on an e-commerce platform - React modules, REST APIs, MySQL models, agile sprints.' },
  { when: 'Jul - Aug 2025', title: 'Oasis Infobyte', body: 'Cybersecurity Analyst Intern - Nmap scans, UFW rules, threat reports, Kali Linux tooling.' },
  { when: '2025 - 2026', title: 'The build years', body: 'SCOUT, CBIT Updates, PeerMart, HomeWorth AI - and the growth experiments running alongside them.' },
  { when: '2026', title: 'GrowthOS & Indenture', body: 'Two bigger swings: an AI growth operating system and a deal-triage daemon for private credit.' },
  { when: 'Now', title: 'Exploring', body: 'AI agents, security research, and the product/growth overlap. Still taking notes.' },
];
