'use client';
import { WA, services } from '@/lib/data';
export default function QuoteForm() {
  const send = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const text = `Hello BrightCoat, I am ${f.name} in ${f.location}. I need ${f.service}. ${f.details}`;
    window.open(`${WA}?text=${encodeURIComponent(text)}`, '_blank');
  };
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required /></label>
      <label>Location<input name="location" required /></label>
      <label>Service<select name="service">{services.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label>
      <label>About the job<textarea name="details" rows="4" /></label>
      <button className="btn">Send on WhatsApp</button>
    </form>
  );
}
