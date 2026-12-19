import { useContext, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { jobs } from '../content/experience';

export default function Experience() {
  const { ExperienceExpand, setExperienceExpand } = useContext(UseContext);
  const [activeId, setActiveId] = useState(jobs[0].id);
  const job = jobs.find(item => item.id === activeId) || jobs[0];

  return (
    <PortfolioWindow
      name="Experience"
      state={ExperienceExpand}
      setState={setExperienceExpand}
      icon="Experience"
      width={660}
      height={480}
      statusLeft={`${jobs.length} job(s)`}
      statusRight={job.company}
    >
      <div className="app_intro">
        <h2 className="app_title">Experience</h2>
        <p className="app_subtitle">
          Two internships, a lot of learning, and a healthy amount of being the least
          experienced person in the room.
        </p>
      </div>

      <div className="tab_row" role="tablist">
        {jobs.map(item => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === activeId}
            className={item.id === activeId ? 'active' : ''}
            onClick={() => setActiveId(item.id)}
          >
            {item.company}
          </button>
        ))}
      </div>

      <article className="job_detail">
        <div className="job_head">
          <h3>{job.company}</h3>
          <span className="job_when">{job.when}</span>
        </div>
        <p className="job_role">{job.role} · {job.where}</p>
        <p>{job.context}</p>

        <h4 className="detail_heading">What I did</h4>
        <ul className="app_list">
          {job.contributions.map(point => <li key={point}>{point}</li>)}
        </ul>

        <p>{job.around}</p>

        <div className="tag_row">
          {job.tools.map(tool => <span className="tag" key={tool}>{tool}</span>)}
        </div>

        {job.image && (
          <figure className="doc_figure">
            <img src={job.image} alt={job.imageCaption || job.company} />
            {job.imageCaption && <figcaption>{job.imageCaption}</figcaption>}
          </figure>
        )}

        <p className="job_note">{job.lesson}</p>
      </article>
    </PortfolioWindow>
  );
}
