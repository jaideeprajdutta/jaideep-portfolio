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
      name="experience"
      state={ExperienceExpand}
      setState={setExperienceExpand}
      icon="experience"
      width={680}
      height={500}
      statusLeft={`${jobs.length} job(s)`}
      statusRight={job.company}
    >
      <div className="app_intro">
        <h2 className="app_title">experience</h2>
        <p className="app_subtitle">
          internships, clubs and the odd operational mess. pick a tab.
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
          {job.when && <span className="job_when">{job.when}</span>}
        </div>

        {job.roles ? (
          <div className="role_timeline">
            {job.roles.map((role, index) => (
              <span key={`${role.title}-${index}`} className="role_step">
                <span className="role_title">{role.title}</span>
                {role.when && <span className="role_when">{role.when}</span>}
                {index < job.roles.length - 1 && <span className="role_arrow">→</span>}
              </span>
            ))}
          </div>
        ) : (
          <p className="job_role">{job.role}{job.where ? ` · ${job.where}` : ''}</p>
        )}

        {job.roles && job.where && <p className="job_role">{job.where}</p>}

        {job.context && <p>{job.context}</p>}

        <h4 className="detail_heading">what i did</h4>
        <ul className="app_list">
          {job.contributions.map(point => <li key={point}>{point}</li>)}
        </ul>

        {job.around && <p>{job.around}</p>}

        {job.tools?.length > 0 && (
          <div className="tag_row">
            {job.tools.map(tool => <span className="tag" key={tool}>{tool}</span>)}
          </div>
        )}

        {job.image && (
          <figure className="doc_figure">
            <img src={job.image} alt={job.imageCaption || job.company} />
            {job.imageCaption && <figcaption>{job.imageCaption}</figcaption>}
          </figure>
        )}

        {job.lesson && <p className="job_note">{job.lesson}</p>}
      </article>
    </PortfolioWindow>
  );
}
