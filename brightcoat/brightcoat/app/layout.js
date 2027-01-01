import './globals.css';
import { Barlow } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
const font = Barlow({ subsets: ['latin'], weight: ['400', '600', '800'] });
export const metadata = {
  title: { default: 'BrightCoat | Painters and Interior Designs', template: '%s | BrightCoat' },
  description: 'Painting, gypsum ceilings, decorative finishes, wall panels and interior design. Call 0788944815.',
};
export default function Layout({ children }) {
  return <html lang="en"><body className={font.className}><Header /><main>{children}</main><Footer /></body></html>;
}
