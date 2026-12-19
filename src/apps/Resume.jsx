import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import resumePdf from '../../Jaideep_Raj_Dutta_Resume.pdf?url';
import fullStackPdf from '../../Jaideep_Raj_Dutta_Resume_Full_Stack.pdf?url';

const files = [
  {
    name: 'Jaideep_Raj_Dutta_Resume.pdf',
    label: 'resume',
    blurb: 'the short one. education, experience, projects, skills.',
    url: resumePdf,
  },
  {
    name: 'Jaideep_Raj_Dutta_Resume_Full_Stack.pdf',
    label: 'full-stack resume',
    blurb: 'the longer one, angled at full-stack and product work.',
    url: fullStackPdf,
  },
];

export default function Resume() {
  const { ResumeExpand, setResumeExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="resume"
      state={ResumeExpand}
      setState={setResumeExpand}
      icon="resume"
      width={520}
      height={360}
      statusLeft="2 file(s)"
      statusRight="512 kb"
    >
      <div className="app_intro">
        <h2 className="app_title">resume</h2>
        <p className="app_subtitle">
          take your pick. same person, slightly different framing.
        </p>
      </div>

      <div className="resume_list">
        {files.map(file => (
          <div className="resume_card" key={file.name}>
            <div className="resume_file_icon">pdf</div>
            <div className="resume_file_info">
              <h3>{file.label}</h3>
              <p>{file.blurb}</p>
              <div className="link_row">
                <a href={file.url} target="_blank" rel="noopener noreferrer">open</a>
                <a href={file.url} download={file.name}>download</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="app_signoff">recruiters: hi. everyone else: also hi.</p>
    </PortfolioWindow>
  );
}
