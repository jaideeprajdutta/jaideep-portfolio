import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';

const skills = [
  'Python', 'JavaScript', 'C++', 'React', 'Node.js', 'SQL',
  'MongoDB', 'Kali Linux', 'Nmap', 'Git', 'Linux', 'Bash',
];

const outside = [
  { role: 'Vice President, Film Club (Chhaaya)', body: 'Led a 40+ member team, coordinated short film productions and ran events.' },
  { role: 'Secretary, Engineers Without Borders CBIT', body: 'Organized technical and community events and coordinated volunteers.' },
  { role: 'Social Service Volunteer, NSS CBIT & Chaitanya Spandana', body: 'Fundraising drives and outreach around education, health and community work.' },
  { role: 'Head Boy, Vignana Jyothi Public School', body: 'Represented 600+ students, ran assemblies, and handled the chaos that comes with it.' },
];

export default function Education() {
  const { EducationExpand, setEducationExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="Education"
      state={EducationExpand}
      setState={setEducationExpand}
      icon="Education"
      width={620}
      height={440}
      statusLeft="1 degree(s)"
      statusRight="32 KB"
    >
      <div className="app_intro">
        <h2 className="app_title">Education</h2>
        <p className="app_subtitle">
          Where the scattered tinkering turned into actual fundamentals.
        </p>
      </div>

      <article className="education_card">
        <h3>Chaitanya Bharathi Institute of Technology (CBIT)</h3>
        <p className="job_role">Hyderabad, Telangana</p>
        <p className="degree_line">B.E. Computer Science · expected 2027</p>
        <p>
          Data structures, operating systems, DBMS, software engineering - the usual
          gauntlet. I leaned hard into the security side of things because breaking
          software on purpose is the fastest way to understand how it works.
        </p>
      </article>

      <h3 className="section_title">Things I've picked up</h3>
      <div className="tag_row">
        {skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}
      </div>

      <h3 className="section_title">Outside the classroom</h3>
      <ul className="app_list">
        {outside.map(item => (
          <li key={item.role}>
            <strong>{item.role}</strong> - {item.body}
          </li>
        ))}
      </ul>

      <p className="app_signoff">Still a student. Still taking notes.</p>
    </PortfolioWindow>
  );
}
