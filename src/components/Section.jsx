import Reveal from './Reveal';

export default function Section({ id, num, title, cmd, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal>
          <div className="sec-head">
            <span className="sec-num">{num}</span>
            <h2>{title}</h2>
            <code className="sec-cmd">{cmd}</code>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
