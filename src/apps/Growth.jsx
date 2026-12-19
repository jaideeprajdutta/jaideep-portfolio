import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { growthStops } from '../content/growth';

export default function Growth() {
  const { GrowthExpand, setGrowthExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="growth & gtm"
      state={GrowthExpand}
      setState={setGrowthExpand}
      icon="growth & gtm"
      width={660}
      height={470}
      statusLeft={`${growthStops.length} stop(s)`}
      statusRight="96 kb"
    >
      <div className="app_intro">
        <h2 className="app_title">growth & gtm</h2>
        <p className="app_subtitle">
          i got into marketing by accident and stayed for the puzzles.
        </p>
      </div>

      {growthStops.map((stop, index) => (
        <section className="growth_stop" key={stop.id}>
          <h3>
            <span className="chapter_number">{index + 1}</span>
            {stop.title}
          </h3>
          <p>{stop.body}</p>
          {stop.href && (
            <div className="link_row">
              <a href={stop.href} target="_blank" rel="noopener noreferrer">{stop.linkLabel || stop.href}</a>
            </div>
          )}
        </section>
      ))}

      <p className="app_signoff">still figuring it out, one experiment at a time.</p>
    </PortfolioWindow>
  );
}
