import Banner from '@/components/Banner';
import { steps, faqs } from '@/lib/data';
import { art } from '@/lib/art';
export const metadata = { title: 'How we work' };
const tips = [
  ['📷', 'Photographs', 'Send clear pictures of each wall or ceiling, including any damaged areas.'],
  ['📐', 'Measurements', 'Approximate room sizes help us understand the job before we visit.'],
  ['🎨', 'Ideas', 'Share pictures of the colours and designs you like.'],
  ['📅', 'Timing', 'Tell us when you would like to start and whether the space is occupied.'],
];
export default function Process() {
  return (
    <>
      <Banner title="How we work" text="Four clear steps, from your first message to the final walk-through." />
      <section>
        <h2 className="mid">Your project, step by step</h2>
        <div className="four">{steps.map(([t, d], i) => <div key={t} className="step"><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="tint">
        <h2 className="mid">What to send us</h2>
        <div className="four">{tips.map(([e, t, d]) => <div key={t} className="step"><b aria-hidden="true">{e}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="split">
        <img className="floaty" src={art.exterior} alt="A brush painting the outside of a house" />
        <div><h2>Before you book</h2>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
    </>
  );
}
