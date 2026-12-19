import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { projects } from '../content/projects';

export default function Projects() {
  const { ProjectsExpand, setProjectsExpand, openDocument } = useContext(UseContext);

  const openProject = (id) => openDocument(`project-${id}`);

  return (
    <PortfolioWindow
      name="Projects"
      state={ProjectsExpand}
      setState={setProjectsExpand}
      icon="Projects"
      width={700}
      height={490}
      statusLeft={`${projects.length} project(s)`}
      statusRight="256 KB"
    >
      <div className="app_intro">
        <h2 className="app_title">Projects</h2>
        <p className="app_subtitle">
          Things I built because I wanted them to exist. Open one to see the details.
        </p>
      </div>

      <div className="project_grid">
        {projects.map(project => (
          <article className="project_card" key={project.id} onDoubleClick={() => openProject(project.id)}>
            <h3>{project.name}</h3>
            <p className="project_tagline">{project.tagline}</p>
            <div className="tag_row">
              {project.tech.map(tag => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <div className="project_actions">
              <button className="win_btn" onClick={() => openProject(project.id)}>Open project</button>
              {project.links.slice(0, 2).map(link => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </PortfolioWindow>
  );
}
