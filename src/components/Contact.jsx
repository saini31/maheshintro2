import Section from './Section';
import Reveal from './Reveal';
import { profile } from '../data';

export default function Contact() {
  return (
    <Section id="contact" num="05" title="Contact" cmd="POST /contact">
      <Reveal>
        <div className="terminal contact-term">
          <div className="term-bar">
            <i className="r" /><i className="y" /><i className="g" />
            <span>curl -X POST /contact</span>
          </div>
          <div className="term-body">
            <div className="tl out">Let's build something reliable together. Reach out through any endpoint:</div>
            <ul className="endpoints">
              <li><span className="badge post">POST</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><span className="badge get">CALL</span><a href={profile.tel}>{profile.phone}</a></li>
              <li><span className="badge put">LINK</span><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/mahesh-saini</a></li>
              <li><span className="badge del">GIT</span><a href={profile.github} target="_blank" rel="noreferrer">github.com/saini31</a></li>
              <li><span className="badge get">CHAT</span><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
            <div className="cta">
              <a className="btn" href={`mailto:${profile.email}`}>$ send --email</a>
              <a className="btn ghost" href={profile.resume} target="_blank" rel="noreferrer">$ download resume</a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
