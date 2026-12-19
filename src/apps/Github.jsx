import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';

const repos = [
  { name: 'growthos', desc: 'an ai growth operating system for digital-first businesses.', lang: 'python' },
  { name: 'Indenture', desc: 'private-credit pipeline and workflow application.', lang: 'typescript' },
  { name: 'Scout-Tool', desc: 'passive recon + basic takeover checks cli tool.', lang: 'python' },
  { name: 'AI-Based-Junior-SOCAnalyst', desc: 'local network monitoring and ai-assisted alert triage.', lang: 'python' },
  { name: 'Bharat-Pro', desc: 'service discovery with semantic search and voice interactions.', lang: 'javascript' },
  { name: 'Peer-Mart', desc: 'a peer-to-peer exchange platform for educational institutions - real-time chat, negotiation and multi-item trading.', lang: 'javascript' },
  { name: 'HomeWorth-AI', desc: 'an ai real estate price predictor for california housing.', lang: 'python' },
  { name: 'ImpactOps', desc: 'ai-powered backlog prioritization tying support tickets to stripe mrr.', lang: 'python' },
  { name: 'Agent-Foundry', desc: 'intelligent systems with llms, rag, agentic workflows and mcp.', lang: 'jupyter notebook' },
];

export default function Github() {
  const { GithubExpand, setGithubExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="github"
      state={GithubExpand}
      setState={setGithubExpand}
      icon="github"
      width={640}
      height={450}
      statusLeft={`${repos.length} repo(s)`}
      statusRight="2048 kb"
    >
      <div className="app_intro">
        <h2 className="app_title">github</h2>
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
              <h3>{repo.name.toLowerCase()}</h3>
              <span className="tag">{repo.lang}</span>
            </div>
            <p>{repo.desc}</p>
          </a>
        ))}
      </div>

      <p className="git_note">
        i skipped embedding a contribution graph - the live one is on{' '}
        <a href="https://github.com/jaideeprajdutta" target="_blank" rel="noopener noreferrer">my github profile</a>
        {' '}rather than a possibly-broken picture here.
      </p>

      <p className="app_signoff">more repos, fewer descriptions. that's the github way.</p>
    </PortfolioWindow>
  );
}
