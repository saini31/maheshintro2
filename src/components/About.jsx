import Section from './Section';
import Reveal from './Reveal';
import { profile } from '../data';

export default function About() {
  return (
    <Section id="about" num="01" title="About" cmd="GET /about">
      <Reveal>
        <div className="about-grid">
          <p className="about-text">{profile.about}</p>
          <div className="code-card">
            <div className="code-head"><span className="badge get">GET</span> /api/v1/developer <span className="status">200 OK</span></div>
            <pre>
{`{
  `}<span className="k">"name"</span>{`: `}<span className="s">"{profile.name}"</span>{`,
  `}<span className="k">"role"</span>{`: `}<span className="s">"{profile.role}"</span>{`,
  `}<span className="k">"experience"</span>{`: `}<span className="s">"{profile.experience}"</span>{`,
  `}<span className="k">"backend"</span>{`: [`}<span className="s">"Laravel"</span>{`, `}<span className="s">"Node.js"</span>{`, `}<span className="s">"PHP"</span>{`],
  `}<span className="k">"frontend"</span>{`: [`}<span className="s">"HTML"</span>{`, `}<span className="s">"CSS"</span>{`, `}<span className="s">"JavaScript"</span>{`, `}<span className="s">"Bootstrap"</span>{`],
  `}<span className="k">"openToWork"</span>{`: `}<span className="n">true</span>{`
}`}
            </pre>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
