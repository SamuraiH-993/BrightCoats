import Link from 'next/link';
export default function NotFound() {
  return <section><h1>Page not found</h1><Link className="btn" href="/">Go to the home page</Link></section>;
}
