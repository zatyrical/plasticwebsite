'use client';

import { ChangeEvent, FormEvent, useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { trackAcceptedEnquiry } from './contactAnalytics';
import EnquiryBotCheck from './EnquiryBotCheck';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type EnquiryType =
  | 'Consultation enquiry'
  | 'Aesthetic surgery'
  | 'Reconstructive surgery'
  | 'Lymphedema / LVA surgery';

export default function ContactForm({ defaultEnquiryType = 'Consultation enquiry' }: { defaultEnquiryType?: EnquiryType }) {
  const messageId = useId();
  const messageHintId = `${messageId}-hint`;
  const statusId = `${messageId}-status`;
  // Retain the active attempt across renders, even before the button is disabled.
  const sendingRef = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const pathname = usePathname();
  // The initial HTML can report the canonical guide even before JavaScript runs.
  const [pageOrigin, setPageOrigin] = useState('https://www.drjeremysun.com');
  const pageUrl = pathname ? `${pageOrigin}${pathname}` : '';
  const [blankField, setBlankField] = useState<string | null>(null);

  // Correcting a local field does not resolve a previous delivery warning.
  const [checkEarlier, setCheckEarlier] = useState(false);
  // Only lock an acknowledged form that still contains the previous enquiry.
  const [retainedReceipt, setRetainedReceipt] = useState(false);
  const reminder = checkEarlier ? 'Please contact the clinic to check whether your earlier enquiry arrived before submitting again.' : '';

  // A local correction doesn't start a new waiting period or clear the last 429.
  const [waitAdvice, setWaitAdvice] = useState('');
  const localAdvice = waitAdvice || reminder;

  useEffect(() => {
    // Preserve the actual host after hydration; the router supplies the pathname.
    setPageOrigin(window.location.origin);
  }, []);

  function handleEdit({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    // Only a local validation notice can be resolved by typing.
    if (blankField === target.name && target.value.trim()) {
      setBlankField(null);
      setStatus(localAdvice ? 'error' : 'idle');
      setMessage(localAdvice);
      return;
    }
    if (status !== 'sent') return;
    setStatus('idle');
    setMessage('Your previous enquiry was received. This is not an appointment confirmation. These changes have not been sent. To update that enquiry, please contact the clinic.');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (sendingRef.current || retainedReceipt) {
      event.preventDefault();
      return;
    }
    // Leave native POST in control unless we can both send and handle the receipt.
    if (typeof fetch !== 'function' || typeof FormData !== 'function' ||
        typeof FormData.prototype.entries !== 'function' || typeof FormData.prototype.get !== 'function' ||
        typeof Object.fromEntries !== 'function') return;

    event.preventDefault();
    const form = event.currentTarget;
    let formData: FormData;
    let body: string;
    let submissionPage: string;
    try {
      formData = new FormData(form);
      // Use one snapshot for the clinic and the accepted event, not a stale hidden field.
      submissionPage = `${window.location.origin}${window.location.pathname}`;
      body = JSON.stringify({ ...Object.fromEntries(formData.entries()), pageUrl: submissionPage });
    } catch {
      // No request has started. Keep any warning about a previous attempt.
      setBlankField(null);
      setStatus('error');
      setMessage('We could not read the form. This attempt was not sent. Your details are still here. ' +
        (localAdvice || 'Please contact the clinic using the links below.'));
      return;
    }

    // Native required accepts whitespace, but the clinic endpoint trims both fields.
    for (const field of ['name', 'message']) {
      if (!String(formData.get(field) ?? '').trim()) {
        setBlankField(field);
        setStatus('error');
        const prompt = field === 'name' ? 'Please enter your name.' : 'Please enter your enquiry message.';
        setMessage(localAdvice ? `${prompt} ${localAdvice}` : prompt);
        form.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
        return;
      }
    }

    sendingRef.current = true;
    setBlankField(null);
    setWaitAdvice('');
    setStatus('sending');
    setMessage('Please wait while we send your enquiry. Edits made while you wait are not included.');

    // A slow connection is not a delivery failure. Keep waiting for the original receipt.
    const waitNotice = window.setTimeout(() => {
      setMessage('We are still waiting for confirmation. Edits made while you wait are not included. Please do not send the form again. To check, contact Astrid using the links below.');
    }, 30000);
    function hasPendingEdits() {
      const current = new FormData(form);
      return ['name', 'email', 'phone', 'enquiryType', 'message'].some(
        field => current.get(field) !== formData.get(field)
      );
    }

    function uncertainReceipt(notice: string) {
      setCheckEarlier(true);
      try {
        return hasPendingEdits() ? `${notice} Changes you made while waiting were not sent.` : notice;
      } catch {
        return notice;
      }
    }

    const unconfirmed = 'We could not confirm that your enquiry was sent. Your details are still here. Please contact the clinic before submitting again.';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body
      });

      const data = await response.json().catch(() => null);

      // An error alongside an acknowledgement leaves delivery uncertain, even on HTTP 200.
      if (response.ok && (data?.ok !== true || typeof data.accepted !== 'boolean' ||
          Object.prototype.hasOwnProperty.call(data, 'error'))) {
        setStatus('error');
        setMessage(uncertainReceipt(unconfirmed));
        return;
      }

      if (response.ok) {
        // Local cleanup cannot undo the service's acknowledgement.
        let edited: boolean | null = null;
        try {
          edited = hasPendingEdits();
          if (!edited) {
            form.reset();
            // A reset listener can cancel without throwing. Only reopen a cleared form.
            const cleared = new FormData(form);
            if (['name', 'email', 'phone', 'message'].some(field => cleared.get(field))) {
              edited = null;
            }
          }
        } catch {
          edited = null;
        }
        setRetainedReceipt(edited !== false);
        setCheckEarlier(false);
        setStatus('sent');
        if (edited === null) {
          setMessage('Your original enquiry was received. This is not an appointment confirmation. Please contact the clinic to make changes rather than sending the form again.');
        } else if (edited) {
          setMessage('Your original enquiry was received. This is not an appointment confirmation. Changes you made while sending were not sent. Please contact the clinic to update your details.');
        } else {
          setMessage('Thank you. Your enquiry has been received. This is not an appointment confirmation. The clinic team will respond through the contact details provided.');
        }
        trackAcceptedEnquiry(response.ok, data, submissionPage);
        return;
      }

      setStatus('error');
      // A gateway failure may follow delivery. Don't pass through arbitrary retry advice.
      const detail = typeof data?.error === 'string' && Object.keys(data).length === 1
        ? data.error : '';
      // These replies precede the limit check, so a previous wait may still apply.
      const keepWait = (message: string, checkFirst = reminder) => {
        if (!waitAdvice) return message;
        const interval = 'If you still need to use the form, wait until 15 minutes have passed since the earlier wait notice.';
        setWaitAdvice(checkFirst ? `${checkFirst} ${interval}` : interval);
        return `${message} ${interval}`;
      };
      if (
        (response.status === 403 && detail === 'Please submit your enquiry from the clinic website.') ||
        ((response.status === 400 || response.status === 413) && detail === 'Invalid enquiry format or size.') ||
        (response.status === 400 && (detail === 'Please provide a valid email address.' ||
          detail === 'Please provide your name, email and enquiry message.')) ||
        (response.status === 422 && detail === 'This message contains a promotional link that cannot be submitted. Please remove it or contact the clinic using the contact details below.')) {
        setMessage(keepWait(reminder ? `${detail} ${reminder}` : detail));
        return;
      }
      // Both exact service-unavailable replies occur before this attempt reaches the mail provider.
      if (response.status === 503 && (
        detail === 'The enquiry form is not configured yet. Please try again later.' ||
        detail === 'The security check is temporarily unavailable. Please contact the clinic directly.'
      )) {
        setMessage(keepWait('The enquiry form is unavailable. This attempt was not sent. Your details are still here. ' +
          (reminder || 'Please contact the clinic using the links below.')));
        return;
      }
      // The earlier attempt may still be pending. This one did not forward any corrections.
      if (response.status === 409 &&
          detail === 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.') {
        setCheckEarlier(true);
        setMessage(keepWait('A similar enquiry was submitted recently. This attempt was not sent. Your details are still here. Please contact the clinic to check whether the earlier enquiry arrived or to update your details.',
          'Please contact the clinic to check whether your earlier enquiry arrived before submitting again.'));
        return;
      }
      if (response.status === 429 &&
          detail === 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.') {
        setWaitAdvice(reminder ? `${reminder} If you need to submit again, wait at least 15 minutes from your last submission attempt.` :
          'Wait at least 15 minutes from your last submission attempt before trying again, or contact the clinic directly.');
        if (reminder) {
          setMessage(`Too many recent enquiries. This attempt was not sent. Your details are still here. ${reminder} If you need to submit again, wait at least 15 minutes.`);
          return;
        }
        setMessage(detail);
        return;
      }
      // Only relay recognised clinic replies. A status code alone is not a receipt.
      const checkRequired = response.status === 422 && (
        detail === 'Please complete the security check before submitting your enquiry.' ||
        detail === 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'
      );
      const knownReceipt =
        (response.status === 502 && detail === 'We could not confirm that your enquiry was sent. Please contact the clinic before submitting again.') ||
        (response.status === 503 && detail === 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.');
      const notice = (checkRequired || knownReceipt) ? detail : '';
      // A failed check precedes the submission limit check. It cannot lift or restart a previous wait.
      if (waitAdvice && (
        checkRequired ||
        (response.status === 503 && knownReceipt)
      )) {
        const advice = 'Wait until 15 minutes have passed since the earlier wait notice before completing a fresh security check. ' +
          (reminder || 'You can also contact the clinic using the links below.');
        setWaitAdvice(advice);
        setMessage('The security check was not completed. This attempt was not sent. ' + advice);
        return;
      }
      // A failed check for this request says nothing about an earlier delivery.
      if (reminder && ((response.status === 503 && knownReceipt) ||
          (response.status === 422 && notice === 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'))) {
        setMessage(`This attempt was not sent because the security check could not be completed. ${reminder}`);
        return;
      }
      if (!notice || response.status === 502) {
        setMessage(uncertainReceipt(notice || unconfirmed));
        return;
      }
      setMessage(reminder ? `${notice} ${reminder}` : notice);
    } catch {
      setStatus('error');
      setMessage(uncertainReceipt(unconfirmed));
    } finally {
      try {
        window.clearTimeout(waitNotice);
        // Siteverify tokens are single use, including when email delivery fails.
        form.dispatchEvent(new Event('enquiry-bot-reset'));
      } finally {
        sendingRef.current = false;
      }
    }
  }

  return (
    <form className="contact-form" action="/api/contact" method="post" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name (required)
          <input
            name="name" onChange={handleEdit} type="text" autoComplete="name" required maxLength={120}
            aria-invalid={blankField === 'name' || undefined}
            aria-describedby={blankField === 'name' ? statusId : undefined}
            pattern="\s*\S[\s\S]*" title="Enter your name, not just spaces."
          />
        </label>
        <label>
          Email (required)
          <input
            name="email" onChange={handleEdit} type="email" autoComplete="email" required maxLength={160}
            pattern=".+@.+[.].+" title="Include the full domain after @, for example name@example.com."
          />
          <span className="form-note">Example: name@example.com</span>
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone (optional)
          <input name="phone" onChange={handleEdit} type="tel" autoComplete="tel" maxLength={60} />
        </label>
        <label>
          Enquiry type
          <select name="enquiryType" onChange={handleEdit} defaultValue={defaultEnquiryType}>
            <option>Consultation enquiry</option>
            <option>Aesthetic surgery</option>
            <option>Reconstructive surgery</option>
            <option>Lymphedema / LVA surgery</option>
            <option>Referral / professional enquiry</option>
          </select>
        </label>
      </div>
      <div className="form-message">
        <label htmlFor={messageId}>Message (required)</label>
        <p id={messageHintId} className="form-note">Please include the reason for enquiry and preferred contact method. Do not include urgent medical information. Limit: 2,000 characters. If you paste a message, check that the ending is included.</p>
        <textarea
          id={messageId} name="message" onChange={handleEdit} rows={5} required maxLength={2000}
          aria-invalid={blankField === 'message' || undefined}
          aria-describedby={blankField === 'message' ? `${messageHintId} ${statusId}` : messageHintId}
        />
      </div>
      <label className="hp-field" aria-hidden="true">
        Leave this field blank
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <input name="pageUrl" type="hidden" value={pageUrl} readOnly />
      <input name="redirectSuccess" type="hidden" value="https://www.drjeremysun.com/enquiry-response/received" readOnly />
      <input name="redirectError" type="hidden" value="https://www.drjeremysun.com/enquiry-response/unconfirmed" readOnly />
      {!retainedReceipt && <EnquiryBotCheck />}
      <button
        className="btn btn-primary" type="submit"
        disabled={retainedReceipt || status === 'sending'}
        aria-busy={status === 'sending' || undefined}
      >
        {retainedReceipt ? 'Enquiry received' : status === 'sending' ? 'Sending…' : 'Submit enquiry'}
      </button>
      <p id={statusId} role="status" aria-atomic="true" className={`form-status ${status}`}>{message}</p>
      <p className="form-note">
        To check whether your enquiry arrived or update your details, <a href="tel:+6569700730">call the clinic on +65 6970 0730</a> or <a href="https://wa.me/6587649219" target="_blank" rel="noreferrer">message Astrid on WhatsApp</a>.
      </p>
      <p className="form-note">For a new non-urgent private consultation enquiry, you can also <a href="https://www.astridplasticsurgery.com/contact-us/" target="_blank" rel="noreferrer">use Astrid Plastic Surgery’s contact form</a>.</p>
      <p className="form-note">This form is for non-urgent enquiries only. It does not establish a doctor-patient relationship until a consultation has taken place.</p>
    </form>
  );
}
