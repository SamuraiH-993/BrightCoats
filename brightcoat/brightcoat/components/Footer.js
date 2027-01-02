import Link from 'next/link';
import Logo from './Logo';
import ChatBot from './ChatBot';
import { address, hours } from '@/lib/info';
import { CALL, WA, services } from '@/lib/data';
export default function Footer() {
  return (
    <>
      <footer>
        <div><Logo /><p>{address}</p>{hours.map(([d, h]) => <p key={d}>{d}: {h}</p>)}</div>
        <div>{services.map((s) => <p key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></p>)}</div>
        <div><p>Call <a href={CALL}>0788 944 815</a></p><p>WhatsApp <a href={WA}>0788 944 815</a></p></div>
      </footer>
      <ChatBot />
    </>
  );
}
