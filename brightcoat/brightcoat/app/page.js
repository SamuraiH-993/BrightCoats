import { art } from '@/lib/art';
import Link from 'next/link';
import ServiceGrid from '@/components/ServiceGrid';
import ColourWall from '@/components/ColourWall';
import Steps from '@/components/Steps';
import { WA } from '@/lib/data';
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Quality finishes. Lasting impressions.</h1>
          <p>Painting, gypsum ceilings, wall panels and complete interiors.</p>
          <a className="btn" href={WA}>Chat on WhatsApp</a>
          <Link className="btn ghost" href="/pricing/">Ask for price</Link>
        </div>
        <div className="frame"><img src={art.brushes} alt="Brushes painting colourful strokes on a wall" /></div>
        <i className="stroke" />
      </section>
      <section><h2>What we do</h2><ServiceGrid /></section>
      <section className="ticker" aria-hidden="true"><div>{'Painting ✦ Ceilings ✦ Wall panels ✦ Wallpaper ✦ Interiors ✦ '.repeat(4)}</div></section>
      <section><h2>Colour in motion</h2><div className="arts">{['painting', 'exterior', 'finishes'].map((k) => <img key={k} src={art[k]} alt={`Artwork: ${k}`} />)}</div></section>
      <ColourWall />
      <Steps />
    </>
  );
}
