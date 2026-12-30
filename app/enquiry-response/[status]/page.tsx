import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type ReceiptProps = { params: Promise<{ status: string }> };

async function receiptStatus(params: ReceiptProps['params']) {
  const { status } = await params;
  if (status !== 'received' && status !== 'unconfirmed') notFound();
  return status;
}

export async function generateMetadata({ params }: ReceiptProps): Promise<Metadata> {
  const status = await receiptStatus(params);
  return {
    title: status === 'received' ? 'Enquiry receipt information' : 'Enquiry delivery unconfirmed',
    description: 'Information after submitting a non-urgent website enquiry.',
    robots: { index: false, follow: true }
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ status: 'received' }, { status: 'unconfirmed' }];
}

export default async function EnquiryResponsePage({ params }: ReceiptProps) {
  const received = (await receiptStatus(params)) === 'received';

  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="container article-narrow">
          <h1>{received ? 'Enquiry status' : 'Sending could not be confirmed'}</h1>
          <p className="lead">{received
            ? 'If the form sent you here, your message was accepted by the enquiry service. This is not an appointment confirmation.'
            : 'We could not confirm that your enquiry was sent. Please contact the clinic before submitting again.'}</p>
        </div>
      </section>
      <section className="section article-content">
        <div className="container article-narrow">
          {received ? (
            <div>
              <p>If you opened this page directly without submitting the form, no enquiry has been sent.</p>
              <p>After you submit an enquiry, the clinic team will respond using the contact details you provided.</p>
              <p>To update those details, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a>.</p>
              <p>For a new non-urgent enquiry, you can <a href="https://www.astridplasticsurgery.com/contact-us/" target="_blank" rel="noreferrer">use Astrid Plastic Surgery’s contact form</a>.</p>
            </div>
          ) : (
            <div>
              <p>For non-urgent enquiries, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a> to check whether your enquiry arrived.</p>
              <p>If you sent the same message again with a different phone number, the clinic may still have the original number. Please confirm the correct contact details with the team.</p>
            </div>
          )}
          <p><Link href="/#contact">Return to the contact section</Link></p>
        </div>
      </section>
    </main>
  );
}
