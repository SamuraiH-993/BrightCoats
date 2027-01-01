import Banner from '@/components/Banner';
import { faqs } from '@/lib/data';
export const metadata = { title: 'FAQ' };
export default function Faq() {
  return <><Banner title="Questions" text="Before you book." /><section>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></>;
}
