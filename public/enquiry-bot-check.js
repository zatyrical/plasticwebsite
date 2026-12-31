/* Shared by the React form and the existing Lymphedasia HTML form. No enquiry
 * details are sent to Cloudflare: only its widget token goes to Siteverify. */
(function () {
  'use strict';
  if (window.enquiryBotCheckInstalled) return;
  window.enquiryBotCheckInstalled = true;
  var records = new Map();
  var loading;
  var slowDownload = false;
  function load() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      // Offer an alternative after 15 seconds without discarding a late successful load.
      var timer = setTimeout(function () {
        slowDownload = true;
        records.forEach(function (record) { record.showDelay(); });
      }, 15000);
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = function () {
        clearTimeout(timer);
        slowDownload = false;
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error('Security check unavailable'));
      };
      script.onerror = function () {
        clearTimeout(timer);
        slowDownload = false;
        reject(new Error('Security check unavailable'));
      };
      document.head.appendChild(script);
    });
    return loading;
  }
  function remove(node) {
    var record = records.get(node);
    if (!record) return;
    records.delete(node);
    record.form.removeEventListener('submit', record.submit, true);
    record.form.removeEventListener('enquiry-bot-reset', record.reset);
    if (record.id !== undefined && window.turnstile) window.turnstile.remove(record.id);
  }
  function mount() {
    document.querySelectorAll('[data-enquiry-bot-check]').forEach(function (node) {
      if (records.has(node) || !node.dataset.sitekey) return;
      var form = node.closest('form');
      var status = node.querySelector('[data-bot-status]');
      var widget = node.querySelector('[data-bot-widget]');
      if (!form || !status || !widget) return;
      var record = { form: form, id: undefined };
      var unavailableNotice = '';
      var blockedAttempt = false;
      var resetFailed = false;
      // Loading the script does not mean the visitor can see or complete the check yet.
      var clinicHelp = ' If it does not load, contact the clinic using the links below.';
      var pendingCheck = 'Please complete the security check before submitting.' + clinicHelp;
      var loadError = 'The security check could not load. Please contact the clinic using the links below.';
      var resetError = 'A fresh security check could not be started. Please contact the clinic using the links below.';
      function show(text, notice) {
        // A late callback from a removed widget must not overwrite a remounted form's notice.
        if (records.get(node) !== record) return;
        unavailableNotice = notice || '';
        status.textContent = text;
      }
      // An asynchronous check update must not erase the result of a blocked submit.
      function showIncomplete(text, unavailable) {
        if (resetFailed) { text = resetError; unavailable = true; }
        show((blockedAttempt ? 'This attempt was not sent. ' : '') + text, unavailable ? text : '');
      }
      function showLoadError() { showIncomplete(loadError, true); }
      record.showDelay = function () {
        showIncomplete('The security check is taking longer than usual. You can wait or contact the clinic using the links below.', true);
      };
      record.submit = function (event) {
        var checked = false;
        var responseReadFailed = false;
        try {
          checked = !resetFailed && record.id !== undefined && window.turnstile && !!window.turnstile.getResponse(record.id);
        } catch (_) {
          // A provider exception must never skip cancellation of an unconfirmed submission.
          responseReadFailed = true;
        }
        if (checked) {
          // A new explicit attempt supersedes the blocked notice, not the form's delivery status.
          if (blockedAttempt) show('Security check complete.');
          blockedAttempt = false;
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        blockedAttempt = true;
        if (responseReadFailed) {
          showIncomplete('The security check could not be confirmed. Please contact the clinic using the links below.', true);
          return;
        }
        if (unavailableNotice) {
          showIncomplete(unavailableNotice, true);
          return;
        }
        showIncomplete(pendingCheck);
      };
      record.reset = function () {
        blockedAttempt = false;
        if (resetFailed) { showIncomplete(resetError, true); return; }
        if (record.id !== undefined) {
          try {
            if (!window.turnstile) throw new Error('Security check unavailable');
            show('Please complete a fresh security check before another submission.' + clinicHelp);
            window.turnstile.reset(record.id);
          } catch (_) {
            // A consumed token may remain visible after a failed reset; require a new widget.
            resetFailed = true;
            showIncomplete(resetError, true);
          }
        }
      };
      records.set(node, record);
      form.addEventListener('submit', record.submit, true);
      form.addEventListener('enquiry-bot-reset', record.reset);
      if (slowDownload) record.showDelay();
      load().then(function (turnstile) {
        if (records.get(node) !== record) return;
        showIncomplete(pendingCheck);
        record.id = turnstile.render(widget, {
          sitekey: node.dataset.sitekey,
          action: 'clinic_enquiry',
          size: 'flexible',
          callback: function () {
            if (resetFailed) return;
            // Completing a check never replays a submission stopped above.
            show(blockedAttempt
              ? 'Security check complete. The blocked attempt was not sent.'
              : 'Security check complete.');
          },
          'expired-callback': function () { showIncomplete('The security check expired. Please complete a fresh check.' + clinicHelp); },
          'timeout-callback': function () {
            showIncomplete('The security check timed out. Please complete a fresh check or contact the clinic using the links below.', true);
          },
          'unsupported-callback': function () {
            showIncomplete('The security check does not work in this browser. Please contact the clinic using the links below.', true);
          },
          'error-callback': showLoadError
        });
      }).catch(showLoadError);
    });
  }
  document.addEventListener('enquiry-bot-check:mount', mount);
  document.addEventListener('enquiry-bot-check:remove', function (event) { remove(event.detail); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
}());
