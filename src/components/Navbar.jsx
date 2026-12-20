import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data';
import { useActiveSection } from '../hooks';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 50);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand">
          <span className="prompt">~/</span>mahesh<span className="dim">.dev</span>
        </a>
        <button className="burger" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              ./{l.label}
            </a>
          ))}
          <a className="btn btn-sm" href={profile.resume} target="_blank" rel="noreferrer">
            resume.pdf
          </a>
        </nav>
      </div>
    </header>
  );
}
