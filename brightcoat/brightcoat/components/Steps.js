import { steps } from '@/lib/data';
import { history } from '@/lib/info';
import { art } from '@/lib/art';
const pictures = [art.message, art.visit, art.quote, art.painting];
export default function Steps() {
  return (
    <>
      <section className="story"><h2>Our story</h2>
        <div className="grid">{history.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section><h2>How a job goes</h2>
        <div className="journey">
          {steps.map(([t, d], i) => (
            <article key={t}>
              <img src={pictures[i]} alt="" />
              <div><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
