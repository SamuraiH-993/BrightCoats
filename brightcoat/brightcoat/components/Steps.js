import { steps } from '@/lib/data';
export default function Steps() {
  return (
    <section><h2>How a job goes</h2>
      <ol>{steps.map(([t, d]) => <li key={t}><strong>{t}</strong><p>{d}</p></li>)}</ol>
    </section>
  );
}
