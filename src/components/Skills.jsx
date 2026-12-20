import Section from './Section';
import Reveal from './Reveal';
import { skills } from '../data';

export default function Skills() {
  return (
    <Section id="skills" num="03" title="Tech Stack" cmd="$ cat package.json">
      <Reveal>
        <div className="code-card pkg">
          <div className="code-head">package.json</div>
          <div className="pkg-body">
            <div className="ln">{'{'}</div>
            {skills.map((g, gi) => (
              <div key={g.group} className="pkg-group">
                <div className="ln ind"><span className="k">"{g.group}"</span>: [</div>
                <div className="chips">
                  {g.items.map((it, i) => (
                    <span key={it} className="chip" style={{ animationDelay: `${(gi * 4 + i) * 60}ms` }}>
                      {it}
                    </span>
                  ))}
                </div>
                <div className="ln ind">]{gi < skills.length - 1 ? ',' : ''}</div>
              </div>
            ))}
            <div className="ln">{'}'}</div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
