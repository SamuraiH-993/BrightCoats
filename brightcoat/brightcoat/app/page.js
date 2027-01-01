import Link from 'next/link';
import ServiceGrid from '@/components/ServiceGrid';
import ColourWall from '@/components/ColourWall';
import Steps from '@/components/Steps';
import Extras from '@/components/Extras';
import { WA } from '@/lib/data';
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Quality finishes. Lasting impressions.</h1>
          <p>Painting, gypsum ceilings, wall panels and complete interiors.</p>
          <a className="btn" href={WA}>Chat on WhatsApp</a>
          <Link className="btn ghost" href="/contact/">Get a quote</Link>
        </div>
        <div className="frame"><img src="/house.jpg" alt="House with blue and cream paintwork" /></div>
        <i className="stroke" />
      </section>
      <section><h2>What we do</h2><ServiceGrid /></section>
      <ColourWall />
      <Steps />
      <Extras />
    </>
  );
}
