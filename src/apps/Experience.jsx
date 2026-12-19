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
      width={700}
      height={510}
      statusLeft={`${jobs.length} job(s)`}
      statusRight={job.current ? 'current' : job.company}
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
          <div className="job_head_meta">
            {job.when && <span className="job_when">{job.when}</span>}
            {job.current && <span className="current_badge">current</span>}
          </div>
        </div>

        <p className="job_role">
          {job.role || job.roles?.[job.roles.length - 1]?.title}
          {job.where ? ` · ${job.where}` : ''}
        </p>

        {job.context && <p>{job.context}</p>}

        {job.roles && (
          <div className="role_list">
            {job.roles.map((role) => (
              <section className="role_block" key={role.title}>
                <div className="role_head">
                  <span className="role_title">{role.title}</span>
                  {role.when && <span className="role_when">{role.when}</span>}
                </div>
                {role.points?.length > 0 && (
                  <ul className="app_list">
                    {role.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </section>
            ))}
            {job.gapNote && <p className="role_note">{job.gapNote}</p>}
          </div>
        )}

        {job.contributions?.length > 0 && (
          <>
            <h4 className="detail_heading">what i did</h4>
            <ul className="app_list">
              {job.contributions.map(point => <li key={point}>{point}</li>)}
            </ul>
          </>
        )}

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
      </article>
    </PortfolioWindow>
  );
}
