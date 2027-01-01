import { steps } from '@/lib/data';
import { history } from '@/lib/info';
export default function Steps() {
  return (
    <>
      <section className="story"><h2>Our story</h2>
        <div className="grid">{history.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section><h2>How a job goes</h2>
        <ol>{steps.map(([t, d]) => <li key={t}><strong>{t}</strong><p>{d}</p></li>)}</ol>
      </section>
    </>
  );
}
