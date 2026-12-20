import Section from './Section';
import Reveal from './Reveal';
import { journey } from '../data';

export default function Journey() {
  return (
    <Section id="journey" num="02" title="Journey" cmd="$ git log --oneline --graph">
      <div className="gitlog">
        {journey.map((j, i) => (
          <Reveal key={j.hash} delay={i * 70}>
            <div className="commit">
              <div className="graph"><span className={`node ${j.current ? 'live' : ''}`} /></div>
              <div className="commit-body">
                <div className="commit-top">
                  <code className="hash">{j.hash}</code>
                  {j.current && <span className="ref">HEAD → main</span>}
                  <span className="period">{j.period}</span>
                </div>
                <h3>{j.title}</h3>
                <div className="org">{j.org}</div>
                <p>{j.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
