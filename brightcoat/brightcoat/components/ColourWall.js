'use client';
import { useState } from 'react';
const colours = [['Royal blue', '#17336b', '#fff'], ['Sunshine', '#f7c212', '#171a3a'], ['Terracotta', '#a94c32', '#fff'], ['Sage', '#8a9a7b', '#171a3a'], ['Warm white', '#f3eee3', '#171a3a']];
export default function ColourWall() {
  const [[name, bg, fg], set] = useState(colours[0]);
  return (
    <section className="wall" style={{ background: bg, color: fg }}>
      <h2>Try a colour on our wall</h2>
      <p>Showing {name}. Real paint differs from screens, so ask for a sample.</p>
      <div className="dots">{colours.map((c) => <button key={c[0]} aria-label={c[0]} style={{ background: c[1] }} onClick={() => set(c)} />)}</div>
    </section>
  );
}
