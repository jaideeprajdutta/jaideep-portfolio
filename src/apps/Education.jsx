import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';

const workAcross = [
  'product thinking and building.',
  'growth and gtm.',
  'research and problem-solving.',
  'project and operations coordination.',
  'stakeholder communication.',
  'process improvement and documentation.',
  'cybersecurity fundamentals.',
  'applied ai and llm-based applications.',
];

const tools = [
  'figma, notion, linear, airtable.',
  'google workspace, slack and excel.',
  'python, sql, javascript and git.',
  'llms, rag and applied ai tools.',
];

export default function Education() {
  const { EducationExpand, setEducationExpand } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="education"
      state={EducationExpand}
      setState={setEducationExpand}
      icon="education"
      width={640}
      height={480}
      statusLeft="1 degree(s)"
      statusRight="cbit"
    >
      <div className="app_intro">
        <h2 className="app_title">education</h2>
        <p className="app_subtitle">
          where the scattered tinkering turned into actual fundamentals.
        </p>
      </div>

      <article className="education_card">
        <h3>chaitanya bharathi institute of technology (cbit)</h3>
        <p className="job_role">hyderabad, india</p>
        <p className="degree_line">bachelor of engineering in computer science · 2023-2027</p>
        <p>
          my academic focus includes cybersecurity, blockchain and iot - with cybersecurity
          as the main one.
        </p>
        <p>
          i studied cybersecurity in depth during roughly my second and third years: web
          security, security fundamentals and secure application development. i also did
          ctfs and practical security exercises, which is where most of it actually clicked.
        </p>
        <p>
          these days i apply that thinking while developing my own applications - including
          testing for issues like sql injection instead of assuming it's fine because it compiles.
        </p>
      </article>

      <h3 className="section_title">things i work across</h3>
      <ul className="app_list">
        {workAcross.map(item => <li key={item}>{item}</li>)}
      </ul>

      <h3 className="section_title">tools and technologies</h3>
      <ul className="app_list">
        {tools.map(item => <li key={item}>{item}</li>)}
      </ul>

      <p className="app_signoff">still a student. still taking notes.</p>
    </PortfolioWindow>
  );
}
