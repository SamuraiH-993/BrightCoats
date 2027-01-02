import Banner from '@/components/Banner';
import Lightbox from '@/components/Lightbox';
import BeforeAfter from '@/components/BeforeAfter';
export const metadata = { title: 'Gallery' };
export default function Gallery() {
  return <><Banner title="Gallery" text="Ideas for your space. Tap a picture to enlarge it." /><section><Lightbox /></section><BeforeAfter /></>;
}
