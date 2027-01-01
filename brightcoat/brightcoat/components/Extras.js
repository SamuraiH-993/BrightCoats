'use client';
import { useEffect, useRef, useState } from 'react';
import { stats, reviews } from '@/lib/info';

function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.max(0, Math.min((now - start) / 1600, 1));
        setN(Math.round(to * p));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    seen.observe(ref.current);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <strong ref={ref}>{n}+</strong>;
}

export default function Extras() {
  return (
    <>
      <section className="stats">
        {stats.map(([n, t]) => <div key={t}><Count to={n} /><span>{t}</span></div>)}
      </section>
      <section>
        <h2>What clients say</h2>
        <div className="grid">
          {reviews.map(([name, text]) => <blockquote key={text}><span>★★★★★</span><p>{text}</p><cite>{name}</cite></blockquote>)}
        </div>
      </section>
    </>
  );
}
