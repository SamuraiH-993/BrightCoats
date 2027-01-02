import Link from 'next/link';
import Logo from './Logo';
import ChatBot from './ChatBot';
import { address, hours } from '@/lib/info';
import { CALL, WA, services } from '@/lib/data';
const pages = [['/about/', 'About'], ['/pricing/', 'Pricing'], ['/process/', 'How we work'], ['/gallery/', 'Gallery'], ['/faq/', 'FAQ'], ['/contact/', 'Contact']];
export default function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="cta"><h2>Ready for a fresh coat?</h2><a className="btn" href={WA}>Chat on WhatsApp</a></div>
        <div className="cols">
          <div><Logo /><p>Quality finishes. Lasting impressions.</p></div>
          <div><h3>Services</h3>{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}/`}>{s.name}</Link>)}</div>
          <div><h3>Explore</h3>{pages.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</div>
          <div><h3>Visit or call</h3><p>{address}</p>{hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}<a href={CALL}>0788 944 815</a></div>
        </div>
        <p className="end">© {new Date().getFullYear()} BrightCoat Painters and Interior Designs</p>
      </footer>
      <ChatBot />
    </>
  );
}
