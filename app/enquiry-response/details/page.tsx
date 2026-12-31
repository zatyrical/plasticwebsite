import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Enquiry not sent: check your details',
  description: 'How to respond when the enquiry form cannot accept your details or a link in your message.',
  robots: { index: false, follow: true }
};

export default function EnquiryDetailsPage() {
  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="container article-narrow">
          <h1>Check your enquiry details</h1>
          <p className="lead">If the form sent you here, this attempt was not sent. A required field was blank, the email address was invalid, or a link in your message could not be submitted.</p>
        </div>
      </section>
      <section className="section article-content">
        <div className="container article-narrow">
          <p>Go back to the form and check your name, email address and message. Spaces alone do not count. Include the full email address, for example name@example.com.</p>
          <p>If you need to share a link that the form cannot accept, please ask the clinic how to share it.</p>
          <p>For non-urgent enquiries, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a>.</p>
          <p>If you are unsure whether an earlier enquiry arrived, check with the clinic before sending it again.</p>
          <p><Link href="/#contact">Return to the contact section</Link></p>
        </div>
      </section>
    </main>
  );
}
