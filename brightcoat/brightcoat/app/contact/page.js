import Banner from '@/components/Banner';
import QuoteForm from '@/components/QuoteForm';
import { CALL, WA } from '@/lib/data';
import { address, hours } from '@/lib/info';
import { art } from '@/lib/art';
export const metadata = { title: 'Contact' };
export default function Contact() {
  const cards = [['Call us', '0788 944 815', CALL], ['WhatsApp', 'Send photos of your space', WA], ['Visit us', address, `https://maps.google.com/?q=${encodeURIComponent(address)}`]];
  return (
    <>
      <Banner title="Let us talk colour" text="Call, message or visit us about your project." />
      <section><div className="ways">{cards.map(([t, d, h]) => <a key={t} href={h}><h3>{t}</h3><p>{d}</p></a>)}</div></section>
      <section className="split">
        <div className="formbox"><h2>Send your request</h2><QuoteForm /></div>
        <div><img className="floaty" src={art.brushes} alt="Paint brushes at work" /><h3>Opening hours</h3>{hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}</div>
      </section>
    </>
  );
}
