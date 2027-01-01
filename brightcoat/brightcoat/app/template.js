'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function Template({ children }) {
  const path = usePathname();
  const ref = useRef(null);
  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), { threshold: 0.08 });
    ref.current.querySelectorAll('section:not(.hero):not(.banner)').forEach((s) => { s.classList.add('reveal'); seen.observe(s); });
    return () => seen.disconnect();
  }, [path]);
  return (
    <div key={path} ref={ref} className="page">
      <div className="wipe" aria-hidden="true" />
      {children}
    </div>
  );
}
