import Link from 'next/link';
import { services } from '@/lib/data';
export default function ServiceGrid() {
  return (
    <div className="grid">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}/`} className="tile">
          <img src={`/${s.img}.jpg`} alt={s.name} />
          <h3>{s.name}</h3><p>{s.text}</p>
        </Link>
      ))}
    </div>
  );
}
