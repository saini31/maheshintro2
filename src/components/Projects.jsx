import Section from './Section';
import Reveal from './Reveal';
import { projects } from '../data';

function Card({ p }) {
  return (
    <div className="project">
      <div className="route">
        <span className="badge get">GET</span>
        <code>/projects/{p.slug}</code>
        <span className="status">200</span>
      </div>
      <div className="shot">
        <img src={p.img} alt={`${p.title} screenshot`} loading="lazy" />
      </div>
      <div className="proj-body">
        <div className="company">{p.company}</div>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {p.link ? (
          <a className="btn btn-sm" href={p.link} target="_blank" rel="noreferrer">
            {p.linkLabel === 'GitHub' ? 'view source ↗' : 'open live ↗'}
          </a>
        ) : (
          <span className="btn btn-sm disabled">private</span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" num="04" title="Projects" cmd="GET /projects?limit=8">
      <div className="proj-grid">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 80}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
