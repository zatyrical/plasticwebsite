import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Please wait before sending another enquiry',
  description: 'What to do if the enquiry form asks you to wait.',
  robots: { index: false, follow: true }
};

export default function EnquiryWaitPage() {
  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="container article-narrow">
          <h1>Please wait before sending another enquiry</h1>
          <p className="lead">If the form sent you here, this attempt was not sent because there were too many recent submissions.</p>
        </div>
      </section>
      <section className="section article-content">
        <div className="container article-narrow">
          <p>If you are unsure whether an earlier enquiry arrived, check with the clinic before sending it again.</p>
          <p>For non-urgent enquiries, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a>.</p>
          <p>If you still need to use the form, wait at least 15 minutes from your last attempt before trying again.</p>
          <p><Link href="/#contact">Return to the contact section</Link></p>
        </div>
      </section>
    </main>
  );
}
