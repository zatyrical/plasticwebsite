import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Enquiry not sent: form unavailable',
  description: 'How to contact the clinic when the enquiry form is unavailable.',
  robots: { index: false, follow: true }
};

export default function EnquiryUnavailablePage() {
  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="container article-narrow">
          <h1>Enquiry form unavailable</h1>
          <p className="lead">If the form sent you here, this attempt was not sent because the enquiry form was unavailable.</p>
        </div>
      </section>
      <section className="section article-content">
        <div className="container article-narrow">
          <p>For non-urgent enquiries, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a>.</p>
          <p>If you are unsure whether an earlier enquiry arrived, check with the clinic before sending it again.</p>
          <p><Link href="/#contact">Return to the contact section</Link></p>
        </div>
      </section>
    </main>
  );
}
