import Banner from '@/components/Banner';
import QuoteForm from '@/components/QuoteForm';
import { CALL, WA } from '@/lib/data';
export const metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <>
      <Banner title="Get a quote" text="Tell us about your job." />
      <section className="split">
        <QuoteForm />
        <div><h2>Talk to us</h2><p>Call <a href={CALL}>0788 944 815</a></p><p>WhatsApp <a href={WA}>0745 142 964</a></p></div>
      </section>
    </>
  );
}
