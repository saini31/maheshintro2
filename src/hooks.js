import { useEffect, useRef, useState } from 'react';

export function useTyping(lines, speed = 38, pause = 900) {
  const [out, setOut] = useState([]);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const acc = [];
      for (const line of lines) {
        let cur = '';
        for (const ch of line.text) {
          if (cancelled) return;
          cur += ch;
          setOut([...acc, { ...line, text: cur }]);
          await sleep(line.fast ? 6 : speed);
        }
        acc.push(line);
        setOut([...acc]);
        await sleep(line.pause ?? pause / 3);
      }
      if (!cancelled) setDone(true);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { out, done };
}

export function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}
