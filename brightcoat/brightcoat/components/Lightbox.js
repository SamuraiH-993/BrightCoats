'use client';
import { art } from '@/lib/art';
import { useRef, useState } from 'react';
import { services } from '@/lib/data';
export default function Lightbox() {
  const [item, setItem] = useState(services[0]);
  const box = useRef(null);
  return (
    <>
      <div className="grid">
        {services.map((s) => (
          <button key={s.slug} className="tile" onClick={() => { setItem(s); box.current.showModal(); }}>
            <img src={art[s.img]} alt={s.name} /><h3>{s.name}</h3>
          </button>
        ))}
      </div>
      <dialog ref={box} onClick={() => box.current.close()}>
        <img src={art[item.img]} alt={item.name} /><p>{item.name}. Tap to close.</p>
      </dialog>
    </>
  );
}
