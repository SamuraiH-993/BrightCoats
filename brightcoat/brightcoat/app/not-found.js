import Link from 'next/link';
import { art } from '@/lib/art';
export default function NotFound() {
  return <section className="lost"><img src={art.brushes} alt="" /><h1>This wall is still blank</h1><p>We could not find that page.</p><Link className="btn" href="/">Go to the home page</Link></section>;
}
