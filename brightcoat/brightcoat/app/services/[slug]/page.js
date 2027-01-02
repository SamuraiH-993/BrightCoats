import { art } from '@/lib/art';
import Link from 'next/link';
import Banner from '@/components/Banner';
import { services, details, ask } from '@/lib/data';
const find = async (params) => { const { slug } = await params; return services.find((s) => s.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) { const s = await find(params); return { title: s.name, description: s.text }; }
export default async function Service({ params }) {
  const s = await find(params);
  return (
    <>
      <Banner title={s.name} text={s.text} />
      <section className="split">
        <img className="swap" src={art[s.img]} alt={s.name} />
        <div><h2>About this service</h2><p>{details[s.slug]}</p><h3>What can be included</h3><ul>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul><a className="btn" href={ask(s.name)} target="_blank" rel="noopener noreferrer">Ask for price</a><Link className="btn ghost" href="/pricing/">All services</Link></div>
      </section>
    </>
  );
}
