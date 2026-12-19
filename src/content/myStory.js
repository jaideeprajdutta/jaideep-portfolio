import { profile } from './profile';

export const storyChapters = [
  {
    title: 'where it started',
    body: `i was the kid who took things apart and then had to explain why there were extra screws on the table. around 15 i found the internet's back door - the "view source" button - and that was it. i started with wix and webflow, made a few amazon affiliate sites, tried my hand at high-ticket sales, and somehow made about $200 from clickbank commissions. none of it was glamorous. all of it was fun. i learned more from one broken landing page than from a hundred tutorials.`,
  },
  {
    title: 'getting into technology',
    body: `eventually tinkering turned into something i wanted to do properly, so i went all in on computer science at chaitanya bharathi institute of technology (cbit) in hyderabad. expected graduation: 2027. somewhere between data structures at 2 a.m. and my first real linux install, the hobby became the plan. the security side pulled me in hard - i like knowing how things break, because that's when you actually understand how they work.`,
  },
  {
    title: 'working with startups',
    body: `the startup bug got me early. at celume studios, an ar/vr and immersive tech studio in hyderabad, i interned on the product side - wireframes, a figma component library, turning user feedback into development tasks, and sitting between design thinking and the engineering team. the team was small, so i also helped bring an early client in and got to be around callnova, their ai voice assistant. later i did a cybersecurity internship at oasis infobyte, working on vulnerability analysis and writing reports that non-technical people could actually follow. both taught me the same lesson from opposite directions - ship something, then make it safe.`,
  },
  {
    title: "things i've built",
    body: `most of what i know came from building things nobody asked for. scout, a recon cli that does the boring security homework for you. cbit updates, a notification system that scrapes campus announcements and mails them out. peermart, a marketplace where students trade stuff with each other. homeworth ai, my first honest attempt at machine learning. and more recently growthos and indenture - one for growth operations, one for the messy business of private-credit deal workflows. some are polished. some are held together by hope and a readme.`,
  },
  {
    title: 'product & growth',
    body: `somewhere along the way i realized distribution is half the product. that sent me down the growth rabbit hole - the gtm operations lab, signalbase, an agentcard growth campaign, affiliate experiments before that. i'm not a "growth hacker". i just got tired of building things and watching nobody use them. growthos is me trying to put that thinking into a system instead of a pile of notes.`,
  },
  {
    title: "what i'm exploring now",
    body: `right now i'm bouncing between three playgrounds: ai agents (llm workflows, rag, mcp - the agent-foundry stuff), security research (browser fingerprinting, ctfs, anything that makes a network cough up a secret), and the product/growth overlap where a tiny tool saves someone an hour. i don't know which one wins. i'm having too much fun to pick.`,
  },
];

export const storyLinks = [
  { label: 'github', href: profile.links.github },
  { label: 'growthos', href: 'https://growthos-woad.vercel.app' },
  { label: 'indenture', href: 'https://indenture-snowy.vercel.app' },
];

export const timeline = [
  { when: 'around 15', title: 'first websites', body: 'wix, webflow, amazon affiliate pages, high-ticket sales experiments, and about $200 of clickbank commissions.' },
  { when: '2023', title: 'cbit, hyderabad', body: 'started computer science at chaitanya bharathi institute of technology. expected graduation 2027.' },
  { when: 'june - september 2025', title: 'celume studios', body: 'product strategy & design intern at an ar/vr studio - ux/ui work, a figma component library, feedback into dev tasks, and an early client.' },
  { when: 'june - august 2025', title: 'oasis infobyte', body: 'technical product intern - security & infrastructure: vulnerability analysis, threat modelling and security reports people could actually read.' },
  { when: '2025 - 2026', title: 'the build years', body: 'scout, cbit updates, peermart, homeworth ai - and the growth experiments running alongside them.' },
  { when: '2026', title: 'growthos & indenture', body: 'two bigger swings: a growth operations platform and a private-credit workflow app.' },
  { when: 'now', title: 'exploring', body: 'ai agents, security research, and the product/growth overlap. still taking notes.' },
];
