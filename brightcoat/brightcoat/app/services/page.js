import Banner from '@/components/Banner';
import ServiceGrid from '@/components/ServiceGrid';
export const metadata = { title: 'Services' };
export default function Services() {
  return <><Banner title="Our services" text="Choose a service to see what it includes." /><section><ServiceGrid /></section></>;
}
