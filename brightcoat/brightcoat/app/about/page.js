import { art } from '@/lib/art';
import Banner from '@/components/Banner';
import Steps from '@/components/Steps';
export const metadata = { title: 'About' };
export default function About() {
  return (
    <>
      <Banner title="About BrightCoat" text="Painters and interior designers." />
      <section className="split">
        <div><h2>One team for the finish</h2><p>Walls, ceilings, panels and colour affect each other. We plan them together, so your room looks like one design.</p></div>
        <img src={art.painting} alt="Paint roller painting a wall" className="poster" />
      </section>
      <Steps />
    </>
  );
}
