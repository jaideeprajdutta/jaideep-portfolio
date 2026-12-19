import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';

const repos = [
  {
    name: 'growthos',
    desc: 'An AI Growth Operating System for digital-first businesses.',
    lang: 'Python',
  },
  {
    name: 'Indenture',
    desc: 'Hybrid deterministic-semantic deal triage daemon. Event-driven pipeline routing and LLM state-machine for private credit origination.',
    lang: 'TypeScript',
  },
  {
    name: 'Peer-Mart',
    desc: 'A peer-to-peer exchange platform built for educational institutions.',
    lang: 'JavaScript',
  },
  {
    name: 'ImpactOps',
    desc: 'AI-powered backlog prioritization engine linking support tickets with Stripe MRR.',
    lang: 'Python',
  },
  {
    name: 'Agent-Foundry',
    desc: 'Building intelligent systems with LLMs, RAG, agentic workflows, memory architectures and MCP.',
    lang: 'Jupyter Notebook',
  },
  {
    name: 'Scout-Tool',
    desc: 'Passive recon + basic takeover checks CLI tool.',
    lang: 'Python',
  },
  {
    name: 'HomeWorth-AI',
    desc: 'An AI real estate price predictor for California housing.',
    lang: 'Python',
  },
];

export default function Github() {
  const { GithubExpand, setGithubExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="GitHub"
      state={GithubExpand}
      setState={setGithubExpand}
      icon="GitHub"
      width={640}
      height={450}
      statusLeft="7 repo(s)"
      statusRight="2048 KB"
    >
      <div className="app_intro">
        <h2 className="app_title">GitHub</h2>
        <p className="app_subtitle">
          <a href="https://github.com/jaideeprajdutta" target="_blank" rel="noopener noreferrer">
            github.com/jaideeprajdutta
          </a>
          {' '}- half workshop, half crime scene.
        </p>
      </div>

      <div className="repo_list">
        {repos.map(repo => (
          <a className="repo_row"
            key={repo.name}
            href={`https://github.com/jaideeprajdutta/${repo.name}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="repo_head">
              <h3>{repo.name}</h3>
              <span className="tag">{repo.lang}</span>
            </div>
            <p>{repo.desc}</p>
          </a>
        ))}
      </div>

      <p className="git_note">
        I skipped embedding a contribution graph - the live one is on{' '}
        <a href="https://github.com/jaideeprajdutta" target="_blank" rel="noopener noreferrer">my GitHub profile</a>
        {' '}rather than a possibly-broken picture here.
      </p>

      <p className="app_signoff">More repos, fewer descriptions. That's the GitHub way.</p>
    </PortfolioWindow>
  );
}
