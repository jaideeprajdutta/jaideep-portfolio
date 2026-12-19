import networkLab from '../../images/Network Lab SS.jpg';

export const jobs = [
  {
    id: 'celume',
    company: 'Celume Studios',
    role: 'Full Stack Developer Intern',
    where: 'Hyderabad, Telangana',
    when: 'June 2025 - August 2025',
    context: `Celume is an AR/VR and immersive tech startup. Small team, big surface area - which meant I spent as much time in product conversations as I did in code.`,
    contributions: [
      'Built core modules for an e-commerce platform in React, and improved component loading along the way.',
      'Developed and integrated 10+ REST APIs covering products, users and order workflows.',
      'Designed 3+ database models and optimised MySQL queries to cut redundant data.',
      'Worked in a 4-person team with agile sprints and weekly feature updates.',
    ],
    around: `I also got to be around CallNova, their AI voice assistant, and sat in on early client conversations. That part wasn't on the internship description, but it taught me the most.`,
    tools: ['React', 'REST APIs', 'MySQL', 'Agile'],
    lesson: `What I took away: in a small team you don't get to say "that's not my job" - and that's a feature, not a bug.`,
    image: null,
  },
  {
    id: 'oasis',
    company: 'Oasis Infobyte',
    role: 'Cybersecurity Analyst Intern',
    where: 'Remote',
    when: 'July 2025 - August 2025',
    context: `A remote security internship where I learned that "hacking" is mostly reading tool output carefully and writing things down.`,
    contributions: [
      'Ran 20+ Nmap scans to find open ports, exposed directories and misconfigurations.',
      'Configured UFW rules to secure SSH/HTTP access and block unnecessary services.',
      'Wrote 6+ threat reports covering phishing, ransomware and DDoS risks with mitigation steps.',
      'Hands-on with Kali Linux, Nmap, Nikto and UFW across multiple test scenarios.',
    ],
    around: `A lot of the lab work was on deliberately vulnerable apps - breaking them in a controlled environment so the findings stayed useful instead of scary.`,
    tools: ['Kali Linux', 'Nmap', 'Nikto', 'UFW'],
    lesson: `What I took away: a finding means nothing until it's written so someone can act on it.`,
    image: networkLab,
    imageCaption: 'Network security assessment lab work',
  },
];
