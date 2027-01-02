'use client';
import { useState } from 'react';
import { art } from '@/lib/art';
export default function BeforeAfter() {
  const [x, setX] = useState(50);
  return (
    <section>
      <h2>Before and after</h2>
      <p>Drag the slider to see how a tired wall can change. This is an illustration.</p>
      <div className="compare">
        <img src={art.interior} alt="Room after painting" />
        <img src={art.before} alt="Room with a cracked wall before painting" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
        <i style={{ left: `${x}%` }} />
        <input type="range" min="0" max="100" value={x} aria-label="Compare before and after" onChange={(e) => setX(Number(e.target.value))} />
      </div>
    </section>
  );
}
