import Link from 'next/link';
import Banner from '@/components/Banner';
import { services } from '@/lib/data';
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
        <img className="swap" src={`/${s.img}.jpg`} alt={s.name} />
        <div><h2>What can be included</h2><ul>{s.includes.map((i) => <li key={i}>{i}</li>)}</ul><Link className="btn" href="/contact/">Get a quote</Link></div>
      </section>
    </>
  );
}
