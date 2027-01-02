import { art } from '@/lib/art';
import Banner from '@/components/Banner';
import { services, ask } from '@/lib/data';
export const metadata = { title: 'Pricing' };
export default function Pricing() {
  return (
    <>
      <Banner title="Pricing" text="Every space is different, so we price each job individually." />
      <section>
        <div className="grid">
          {services.map((s) => (
            <article key={s.slug} className="card">
              <img src={art[s.img]} alt={s.name} />
              <div>
                <h3>{s.name}</h3><p>{s.text}</p>
                <ul>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <a className="btn" href={ask(s.name)} target="_blank" rel="noopener noreferrer">Ask for price</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
