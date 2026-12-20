import { useTyping } from '../hooks';
import { profile } from '../data';

const lines = [
  { text: 'whoami', kind: 'cmd' },
  { text: 'mahesh_saini — backend-focused full stack developer', kind: 'out' },
  { text: 'cat stack.txt', kind: 'cmd' },
  { text: 'Laravel · Node.js · PHP · MySQL · REST APIs', kind: 'out' },
  { text: 'curl -s api.mahesh.dev/status', kind: 'cmd' },
  { text: '{ "available": true, "experience": "2.5 yrs", "status": 200 }', kind: 'json', fast: true },
];

export default function Hero() {
  const { out, done } = useTyping(lines, 32);
  return (
    <section id="home" className="hero">
      <div className="grid-bg" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot" /> open to backend roles</p>
          <h1>
            Hi, I'm <span className="grad">{profile.name}</span>
          </h1>
          <h2 className="hero-sub">
            I build <span className="grad-2">scalable APIs</span> &amp; reliable backends.
          </h2>
          <p className="lead">
            {profile.role} with {profile.experience} of experience shipping Laravel, Node.js and
            PHP systems — REST APIs, payment gateways and production-grade performance work.
          </p>
          <div className="cta">
            <a href="#projects" className="btn">
              $ view --projects
            </a>
            <a href="#contact" className="btn ghost">
              $ ping me
            </a>
          </div>
          <div className="stats">
            <div><b>2.5+</b><span>years exp.</span></div>
            <div><b>8</b><span>projects</span></div>
            <div><b>5+</b><span>payment gateways</span></div>
          </div>
        </div>

        <div className="terminal" aria-label="Terminal intro">
          <div className="term-bar">
            <i className="r" /><i className="y" /><i className="g" />
            <span>mahesh@backend: ~</span>
          </div>
          <div className="term-body">
            {out.map((l, i) => (
              <div key={i} className={`tl ${l.kind}`}>
                {l.kind === 'cmd' && <span className="prompt">$ </span>}
                {l.text}
              </div>
            ))}
            <div className="tl cmd">
              <span className="prompt">$ </span>
              <span className={`caret ${done ? 'blink' : ''}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
