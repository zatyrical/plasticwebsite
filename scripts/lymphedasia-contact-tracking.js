/* Installed in the existing Gutenberg HTML block on Lymphedasia contact page 5034. */
(function () {
  'use strict';
  function initialise() {
    var form = document.getElementById('la-contact-form');
    if (!form || form.dataset.enquiryTracking === 'ready') return;
    // Keep native POST if the enhanced handler cannot validate or build the request.
    if (typeof window.fetch !== 'function' || typeof window.FormData !== 'function' ||
        typeof window.FormData.prototype.entries !== 'function' || typeof Object.fromEntries !== 'function' ||
        typeof form.reportValidity !== 'function') return;
    var button = form.querySelector('button[type="submit"]');
    var status = document.getElementById('la-form-status');
    if (!button || !status) return;
    form.dataset.enquiryTracking = 'ready';
    var sending = false;
    var sent = false;
    var editableFields = ['name', 'email', 'phone', 'enquiryType', 'message'];
    var laterEditShown = false;
    function track(name, method) {
      try {
        if (typeof window.gtag === 'function') window.gtag('event', name, {
          send_to: 'G-B2Z67J9YDP',
          method: method,
          form_id: 'la-contact-form',
          page_location: window.location.origin + window.location.pathname
        });
      } catch (_) {
        // Analytics failure must not change the enquiry's acceptance status.
      }
    }
    // Keep the live region available before updates, without an empty grid row.
    function clearStatus() {
      status.textContent = '';
      status.className = 'la-form-status';
      status.style.position = 'absolute';
      status.style.padding = '0';
    }
    clearStatus();
    status.setAttribute('aria-atomic', 'true');
    status.hidden = false;
    function show(message, state) {
      status.style.position = '';
      status.style.padding = '';
      status.className = 'la-form-status ' + state;
      status.textContent = message;
    }
    // Correcting a local field does not resolve a previous delivery warning.
    var reminder = '';
    // A native error return can follow either a rejected form or an uncertain delivery.
    // The URL alone does not prove that this visitor submitted anything.
    if (window.location.pathname === '/contact/' && window.location.search === '?form-error=1') {
      reminder = 'If you returned here after submitting the form and saw no confirmation, please contact the clinic before sending again.';
      show(reminder, 'error');
    }
    var checkEarlier = 'Please contact the clinic to check whether your earlier enquiry arrived before submitting again.';
    // A local correction doesn't start a new waiting period or clear the last 429.
    var waitAdvice = '';
    var invalidField = null;
    var previousHelp = null;
    function clearFieldError() {
      if (!invalidField) return;
      invalidField.removeAttribute('aria-invalid');
      if (previousHelp === null) invalidField.removeAttribute('aria-describedby');
      else invalidField.setAttribute('aria-describedby', previousHelp);
      invalidField = null;
      if (waitAdvice || reminder) return show(waitAdvice || reminder, 'error');
      clearStatus();
    }
    function handleEdit(event) {
      // Editing must never clear a delivery or security warning.
      if (invalidField === event.target && event.target.value.trim()) clearFieldError();
      // Keep the original receipt distinct from new text. Announce only once.
      if (!sent || laterEditShown || editableFields.indexOf(event.target.name) === -1) return;
      laterEditShown = true;
      show('Your previous enquiry was received. This is not an appointment confirmation. These changes have not been sent. Please contact Astrid using the links below to update your details.', 'sent');
    }
    form.addEventListener('input', handleEdit);
    form.addEventListener('change', handleEdit);
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (sending || sent || !form.reportValidity()) return;
      var payload, body;
      try {
        payload = Object.fromEntries(new FormData(form).entries());
        body = JSON.stringify(payload);
      } catch (_) {
        // No request has started. Keep any warning about a previous attempt.
        clearFieldError();
        show('We could not read the form. This attempt was not sent. Your details are still here. ' +
          (waitAdvice || reminder || 'Please contact the clinic using the links below.'), 'error');
        return;
      }
      if (String(payload.website || '').trim()) return;
      // Native required accepts whitespace; the clinic trims these fields before validation.
      var blank = !String(payload.name || '').trim() ? 'name' :
        !String(payload.message || '').trim() ? 'message' : null;
      clearFieldError();
      if (blank) {
        var prompt = blank === 'name' ? 'Please enter your name.' : 'Please enter your enquiry message.';
        var localAdvice = waitAdvice || reminder;
        show(localAdvice ? prompt + ' ' + localAdvice : prompt, 'error');
        var field = form.querySelector('[name="' + blank + '"]');
        if (field) {
          invalidField = field;
          previousHelp = field.getAttribute('aria-describedby');
          field.setAttribute('aria-invalid', 'true');
          field.setAttribute('aria-describedby', previousHelp ? previousHelp + ' ' + status.id : status.id);
          field.focus();
        }
        return;
      }
      function hasPendingEdits() {
        var current = Object.fromEntries(new FormData(form).entries());
        return editableFields.some(function (field) {
          return current[field] !== payload[field];
        });
      }
      function showUnconfirmed() {
        reminder = checkEarlier;
        var notice = 'We could not confirm that your enquiry was sent. Your details are still here. Please contact Astrid using the links below before submitting again.';
        try {
          if (hasPendingEdits()) notice += ' Changes you made while waiting were not sent.';
        } catch (_) {
          // Preserve the delivery warning even if the form can no longer be read.
        }
        show(notice, 'error');
      }
      var previousWait = waitAdvice;
      waitAdvice = '';
      sending = true;
      button.disabled = true;
      button.textContent = 'Sending…';
      show('Sending your enquiry… Edits made while you wait are not included.', 'sending');
      // A slow connection is not a delivery failure. Keep waiting for the original receipt.
      var waitNotice = window.setTimeout(function () {
        show('We are still waiting for confirmation. Edits made while you wait are not included. Please do not send the form again. To check, contact Astrid using the links below.', 'sending');
      }, 30000);
      try {
        var response = await window.fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body
        });
        var result = await response.json().catch(function () { return null; });
        // An error and an acknowledgement together cannot establish delivery either way.
        var errorOnly = result && typeof result.error === 'string' && Object.keys(result).length === 1;
        // These replies precede the limit check, so a previous wait may still apply.
        function keepWait(message) {
          if (!previousWait) return message;
          var interval = 'If you still need to use the form, wait until 15 minutes have passed since the earlier wait notice.';
          waitAdvice = reminder ? reminder + ' ' + interval : interval;
          return message + ' ' + interval;
        }
        if (!response.ok && errorOnly && (
          (response.status === 403 && result.error === 'Please submit your enquiry from the clinic website.') ||
          ((response.status === 400 || response.status === 413) && result.error === 'Invalid enquiry format or size.') ||
          (response.status === 400 && (result.error === 'Please provide a valid email address.' ||
            result.error === 'Please provide your name, email and enquiry message.')) ||
          (response.status === 422 && result.error === 'This message contains a promotional link that cannot be submitted. Please remove it or contact the clinic using the contact details below.'))) {
          show(keepWait(result.error + ' Your details are still here.' + (reminder ? ' ' + reminder : ' You can also contact Astrid using the links below.')), 'error');
          return;
        }
        // These exact service-unavailable replies occur before this attempt reaches the mail provider.
        if (!response.ok && response.status === 503 && errorOnly && (
          result.error === 'The enquiry form is not configured yet. Please try again later.' ||
          result.error === 'The security check is temporarily unavailable. Please contact the clinic directly.'
        )) {
          show(keepWait('The enquiry form is unavailable. This attempt was not sent. Your details are still here. ' +
            (reminder || 'Please contact Astrid using the links below.')), 'error');
          return;
        }
        var verificationFailed = !response.ok && response.status === 503 && errorOnly &&
          result.error === 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.';
        // A failed check precedes the submission limit check. It cannot lift or restart a previous wait.
        var checkRequired = !response.ok && errorOnly && response.status === 422 && (
          result.error === 'Please complete the security check before submitting your enquiry.' ||
          result.error === 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'
        );
        if (previousWait && (verificationFailed || checkRequired)) {
          waitAdvice = 'Wait until 15 minutes have passed since the earlier wait notice before completing a fresh security check. ' +
            (reminder || 'You can also contact Astrid using the links below.');
          show('The security check was not completed. This attempt was not sent. ' + waitAdvice, 'error');
          return;
        }
        // A failed check for this request says nothing about an earlier delivery.
        if (reminder && (verificationFailed || (!response.ok && errorOnly && response.status === 422 &&
            result.error === 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'))) {
          show('This attempt was not sent because the security check could not be completed. ' + reminder, 'error');
          return;
        }
        // Only the explicit verification failure offers a fresh check.
        if (verificationFailed) {
          show('The security check could not be verified. No enquiry was sent. Your details are still here. Please try a fresh check or contact Astrid using the links below.', 'error');
          return;
        }
        // The earlier attempt may still be pending. This one did not forward any corrections.
        if (!response.ok && response.status === 409 && errorOnly &&
            result.error === 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.') {
          reminder = checkEarlier;
          show(keepWait('A similar enquiry was submitted recently. This attempt was not sent. Your details are still here. Please contact the clinic to check whether the earlier enquiry arrived or to update your details.'), 'error');
          return;
        }
        if (!response.ok && response.status === 429 && errorOnly &&
            result.error === 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.') {
          waitAdvice = reminder ? reminder + ' If you need to submit again, wait at least 15 minutes from your last submission attempt.' :
            'Wait at least 15 minutes from your last submission attempt before trying again, or contact the clinic directly.';
          if (reminder) {
            show('Too many recent enquiries. This attempt was not sent. Your details are still here. ' +
              reminder + ' If you need to submit again, wait at least 15 minutes.', 'error');
            return;
          }
          show(result.error + ' Your details are still here. You can also contact Astrid using the links below.', 'error');
          return;
        }
        // Unknown replies must not suggest a retry or claim delivery.
        if (checkRequired) {
          show(result.error + ' Your details are still here. ' +
            (reminder || 'You can also contact Astrid using the links below.'), 'error');
          return;
        }
        if (!response.ok || !result || result.ok !== true || typeof result.accepted !== 'boolean' ||
            Object.prototype.hasOwnProperty.call(result, 'error')) {
          showUnconfirmed();
          return;
        }
        reminder = '';
        sent = true;
        // Local cleanup cannot undo the service's acknowledgement.
        var edited;
        try {
          edited = hasPendingEdits();
          if (!edited) form.reset();
        } catch (_) {
          edited = null;
        }
        if (edited === null) {
          show('Your original enquiry was received. This is not an appointment confirmation. Please contact Astrid using the links below to make changes rather than sending the form again.', 'sent');
        } else if (edited) {
          show('Your original enquiry was received. This is not an appointment confirmation. Changes you made while sending were not sent. Please contact Astrid using the links below to update your details.', 'sent');
        } else {
          show('Thank you. Your enquiry has been received. This is not an appointment confirmation. The clinic team will respond through the contact details provided.', 'sent');
        }
        if (result.accepted === true) track('generate_lead', 'lymphedasia_contact_form');
      } catch (_) {
        showUnconfirmed();
      } finally {
        window.clearTimeout(waitNotice);
        // A locked receipt needs no further challenge. Keep the reset for every outcome.
        if (sent) {
          var check = form.querySelector('[data-enquiry-bot-check]');
          if (check) check.hidden = true;
        }
        form.dispatchEvent(new Event('enquiry-bot-reset'));
        sending = false;
        button.disabled = sent;
        button.textContent = sent ? 'Enquiry received' : 'Submit enquiry';
      }
    });
    form.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a[href]');
      if (!link || !form.contains(link)) return;
      var url = new URL(link.href, window.location.href);
      if (url.hostname === 'wa.me') track('whatsapp_click', 'astrid_whatsapp');
      else if (url.hostname === 'www.astridplasticsurgery.com' && url.pathname === '/contact-us/') track('external_contact_click', 'astrid_contact_form');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise, { once: true });
  else initialise();
}());
