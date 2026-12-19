import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import resumePdf from '../../Jaideep_Raj_Dutta_Resume.pdf?url';
import fullStackPdf from '../../Jaideep_Raj_Dutta_Resume_Full_Stack.pdf?url';

const files = [
  {
    name: 'Jaideep_Raj_Dutta_Resume.pdf',
    label: 'Resume',
    blurb: 'The short one. Education, experience, projects, skills.',
    url: resumePdf,
  },
  {
    name: 'Jaideep_Raj_Dutta_Resume_Full_Stack.pdf',
    label: 'Full-Stack Resume',
    blurb: 'The longer one, angled at full-stack and product work.',
    url: fullStackPdf,
  },
];

export default function Resume() {
  const { ResumeExpand, setResumeExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="Resume"
      state={ResumeExpand}
      setState={setResumeExpand}
      icon="Resume"
      width={520}
      height={360}
      statusLeft="2 file(s)"
      statusRight="512 KB"
    >
      <div className="app_intro">
        <h2 className="app_title">Resume</h2>
        <p className="app_subtitle">
          Take your pick. Same person, slightly different framing.
        </p>
      </div>

      <div className="resume_list">
        {files.map(file => (
          <div className="resume_card" key={file.name}>
            <div className="resume_file_icon">PDF</div>
            <div className="resume_file_info">
              <h3>{file.label}</h3>
              <p>{file.blurb}</p>
              <div className="link_row">
                <a href={file.url} target="_blank" rel="noopener noreferrer">Open</a>
                <a href={file.url} download={file.name}>Download</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="app_signoff">Recruiters: hi. Everyone else: also hi.</p>
    </PortfolioWindow>
  );
}
