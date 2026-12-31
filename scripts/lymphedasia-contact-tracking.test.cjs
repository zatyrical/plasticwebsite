const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(__dirname + '/lymphedasia-contact-tracking.js', 'utf8');
function setup(fetchResponse, overrides = {}) {
  const events = [], requests = [], handlers = {};
  const button = { disabled: false, textContent: 'Submit enquiry' };
  const status = {
    hidden: true, id: 'la-form-status', style: {}, writes: [],
    setAttribute(key, value) { this[key] = value; },
    get textContent() { return this.text; },
    set textContent(value) {
      this.writes.push({ hidden: this.hidden, position: this.style.position, value });
      this.text = value;
    }
  };
  const check = { hidden: false };
  const focused = [];
  const fields = {};
  const payload = { name: 'Mock person', email: 'mock@example.test', message: 'Mock enquiry', website: '', ...overrides.payload };
  const form = { dataset: {}, action: 'https://www.drjeremysun.com/api/contact', resets: 0,
    botResets: 0, dispatchEvent(event) { if (event.type === 'enquiry-bot-reset') this.botResets++; },
    querySelector(selector) {
      if (selector === '[data-enquiry-bot-check]') return check;
      if (selector === 'button[type="submit"]') return button;
      const attrs = new Map();
      return fields[selector] ??= {
        focus: () => focused.push(selector),
        getAttribute: key => attrs.get(key) ?? null,
        setAttribute: (key, value) => attrs.set(key, value),
        removeAttribute: key => attrs.delete(key)
      };
    },
    reportValidity: overrides.noReportValidity ? undefined : () => true, contains: () => true,
    reset() { this.resets++; }, addEventListener(name, callback) { handlers[name] = callback; } };
  const timers = new Map();
  const window = {
    setTimeout(fn, ms) { timers.set(fn, ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
    location: { origin: 'https://lymphedasia.com', pathname: '/contact/', href: 'https://lymphedasia.com/contact/?private=ignored' },
    fetch: async (url, options) => { requests.push({ url, options }); return typeof fetchResponse === 'function' ? fetchResponse() : fetchResponse; },
    FormData: class {
      entries() {
        if (overrides.readFailure?.active) throw new Error('Private form read error');
        return Object.entries(payload);
      }
    },
    gtag: (...args) => events.push(args), ...overrides.window };
  const document = { readyState: 'complete', getElementById: id => id === 'la-contact-form' ? form : status };
  const context = vm.createContext({ window, document, FormData: window.FormData, URL, Event });
  if (overrides.noFromEntries) vm.runInContext('Object.fromEntries = undefined', context);
  vm.runInContext(source, context);
  return { form, button, check, focused, status, events, requests, handlers, context, payload, timers, submit: () => handlers.submit({ preventDefault() {} }) };
}
test('counts exactly one accepted enquiry, with fixed parameters and no submitted personal data', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) });
  await s.submit(); await s.submit();
  assert.equal(s.requests.length, 1); assert.equal(s.events.length, 1); assert.equal(s.form.resets, 1);
  assert.equal(s.events[0][1], 'generate_lead'); assert.equal(s.events[0][2].send_to, 'G-B2Z67J9YDP');
  assert.equal(s.events[0][2].page_location, 'https://lymphedasia.com/contact/');
  for (const key of ['name', 'email', 'phone', 'message', 'enquiryType', 'enquiry_type']) assert.equal(key in s.events[0][2], false);
  assert.equal(s.status.className, 'la-form-status sent'); assert.equal(s.button.disabled, true);
  assert.equal(s.check.hidden, true);
  assert.equal(s.form.botResets, 1);
});
for (const [label, response] of [
  ['HTTP rejection', { ok: false, json: async () => ({ error: 'failed' }) }],
  ['unacknowledged 200', { ok: true, json: async () => ({}) }],
  ['invalid response JSON', { ok: true, json: async () => { throw Error('invalid'); } }],
  ['network failure', async () => { throw Error('offline'); }]
]) test(label + ' is not a lead and retains form fields', async () => {
  const s = setup(response); await s.submit();
  assert.equal(s.events.length, 0); assert.equal(s.form.resets, 0); assert.equal(s.button.disabled, false);
  assert.equal(s.check.hidden, false);
  assert.equal(s.status.className, 'la-form-status error');
  assert.equal(s.form.botResets, 1);
});
for (const [field, value] of [['name', '   '], ['message', '\n \t\n']]) {
  test('whitespace-only ' + field + ' keeps the check and lets the visitor correct the field', async () => {
    const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) }, { payload: { [field]: value } });
    const before = { ...s.payload };
    await s.submit();
    assert.equal(s.requests.length, 0);
    assert.equal(s.events.length, 0);
    assert.equal(s.form.resets, 0);
    assert.equal(s.form.botResets, 0);
    assert.equal(s.check.hidden, false);
    assert.equal(s.button.disabled, false);
    assert.equal(s.timers.size, 0);
    assert.deepEqual(s.payload, before);
    assert.deepEqual(s.focused, ['[name="' + field + '"]']);
    assert.equal(s.status.hidden, false);
    assert.ok(s.status.textContent.includes(field));

    s.payload[field] = field === 'name' ? '  Mock person  ' : '\n  Line one\nLine two  ';
    await s.submit();
    assert.equal(s.requests.length, 1);
    assert.deepEqual(JSON.parse(s.requests[0].options.body), s.payload);
    assert.equal(s.events.length, 1);
    assert.equal(s.form.botResets, 1);
    assert.equal(s.button.disabled, true);
  });
}
test('concurrent submission is ignored', async () => {
  let resolve; const waiting = new Promise(r => { resolve = r; });
  const s = setup(() => waiting); const first = s.submit(); await s.submit();
  assert.equal(s.requests.length, 1); resolve({ ok: true, json: async () => ({ ok: true, accepted: true }) }); await first;
  assert.equal(s.events.length, 1);
});
test('analytics failure does not turn an accepted enquiry into an error', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) }, { window: { gtag() { throw Error('blocked'); } } });
  await s.submit(); assert.equal(s.status.className, 'la-form-status sent'); assert.equal(s.form.resets, 1);
});
test('honeypot does not submit or count', async () => {
  const s = setup(null, { payload: { website: 'spam' } }); await s.submit();
  assert.equal(s.requests.length, 0); assert.equal(s.events.length, 0);
});
test('unsupported fetch preserves native HTML form submission', () => {
  const s = setup(null, { window: { fetch: undefined } }); assert.equal(s.handlers.submit, undefined);
});
for (const [feature, overrides] of [
  ['Object.fromEntries', { noFromEntries: true }],
  ['FormData.entries', { window: { FormData: class {} } }],
  ['reportValidity', { noReportValidity: true }]
]) {
  test('missing ' + feature + ' leaves native submission available', () => {
    const s = setup(null, overrides);
    assert.equal(s.handlers.submit, undefined);
    assert.equal(s.button.disabled, false);
    assert.equal(s.form.dataset.enquiryTracking, undefined);
  });
}
test('duplicate script does not attach another listener', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) }); const handler = s.handlers.submit;
  vm.runInContext(source, s.context); assert.equal(s.handlers.submit, handler);
});
test('contact link clicks stay separate from enquiries', () => {
  const s = setup(null);
  for (const href of ['https://wa.me/6587649219', 'https://www.astridplasticsurgery.com/contact-us/']) {
    s.handlers.click({ target: { closest: () => ({ href }) } });
  }
  assert.deepEqual(s.events.map(e => e[1]), ['whatsapp_click', 'external_contact_click']);
});

test('explicit non-acceptance retains a generic anti-spam receipt without counting a lead', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: false }) });
  await s.submit(); await s.submit();
  assert.equal(s.events.length, 0);
  assert.equal(s.requests.length, 1);
  assert.equal(s.form.resets, 1);
  assert.equal(s.status.className, 'la-form-status sent');
  assert.match(s.status.textContent, /Your enquiry has been received/);
  assert.equal(s.button.disabled, true);
});

test('unknown or malformed acceptance keeps fields and never counts or asserts receipt', async () => {
  for (const result of [
    { ok: true },
    ...[null, 'true', 'false', 1, 0, {}, []].map(accepted => ({ ok: true, accepted })),
    { accepted: true },
    { ok: false, accepted: true }
  ]) {
    const s = setup({ ok: true, json: async () => result });
    await s.submit();
    assert.equal(s.events.length, 0, JSON.stringify(result));
    assert.equal(s.form.resets, 0, JSON.stringify(result));
    assert.equal(s.requests.length, 1);
    assert.equal(s.status.className, 'la-form-status error');
    assert.match(s.status.textContent, /before submitting again/);
    assert.doesNotMatch(s.status.textContent, /has been received/);
    assert.equal(s.button.disabled, false);
  }
});

test('HTTP and transport uncertainty ask for confirmation before another submission', async () => {
  for (const response of [
    { ok: false, json: async () => ({ error: 'We could not confirm that your enquiry was sent.' }) },
    { ok: true, json: async () => { throw Error('truncated JSON'); } },
    async () => { throw Error('lost connection'); }
  ]) {
    const s = setup(response); await s.submit();
    assert.equal(s.events.length, 0); assert.equal(s.form.resets, 0);
    assert.equal(s.requests.length, 1);
    assert.match(s.status.textContent, /before submitting again/);
    assert.doesNotMatch(s.status.textContent, /try again later/);
  }
});

test('a duplicate does not confirm delivery or forward corrected contact details', async () => {
  const error = 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.';
  const s = setup({ ok: false, status: 409, json: async () => ({ error }) }, { payload: { phone: 'corrected' } });
  const pending = s.submit();
  s.payload.phone = 'changed again';
  await pending;
  assert.match(s.status.textContent, /This attempt was not sent/);
  assert.match(s.status.textContent, /contact the clinic to check whether the earlier enquiry arrived or to update your details/);
  assert.equal(s.status.className, 'la-form-status error');
  assert.equal(s.form.resets, 0);
  assert.equal(s.button.disabled, false);
  assert.equal(s.requests.length, 1);
  assert.equal(s.events.length, 0);
  assert.equal(s.form.botResets, 1);
});

test('definite validation, blocked-link and throttling responses explain the next step without losing fields or counting a lead', async () => {
  for (const [code, error] of [
    [400, 'Please provide a valid email address.'],
    [403, 'Please submit your enquiry from the clinic website.'],
    [413, 'Invalid enquiry format or size.'],
    [422, 'This message contains a promotional link that cannot be submitted. Please remove it or contact the clinic using the contact details below.'],
    [429, 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.']
  ]) {
    const s = setup({ ok: false, status: code, json: async () => ({ error }) });
    await s.submit();
    assert.ok(s.status.textContent.startsWith(error));
    assert.match(s.status.textContent, /Your details are still here/);
    assert.equal(s.status.className, 'la-form-status error');
    assert.equal(s.form.resets, 0);
    assert.equal(s.button.disabled, false);
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 0);
  }
});

test('unexpected markup is not displayed as clinic advice', async () => {
  const text = '<img src=x onerror=alert(1)>Remove the link.';
  const s = setup({ ok: false, status: 422, json: async () => ({ error: text }) });
  await s.submit();
  assert.match(s.status.textContent, /could not confirm/);
  assert.ok(!s.status.textContent.includes(text));
  assert.equal(s.status.innerHTML, undefined);
  assert.equal(s.form.resets, 0);
  assert.equal(s.events.length, 0);
});

test('unknown, oversized or provider errors retain the existing cautious contact message', async () => {
  for (const [code, error] of [
    [400, ' Please provide a valid email address. '],
    [400, 'Please submit again.'], [403, 'Retry now.'], [413, 'Enquiry received.'],
    [422, 'Please send again.'], [429, 'Submit now.'], [422, 'Please provide a valid email address.'],
    [502, 'Private provider detail'], [503, 'Unavailable'], [401, 'Unexpected'], [409, 'Please send again.'], [429, 'x'.repeat(401)], [422, {}], [400, '   ']]) {
    const s = setup({ ok: false, status: code, json: async () => ({ error }) });
    await s.submit();
    assert.match(s.status.textContent, /could not confirm/);
    assert.match(s.status.textContent, /before submitting again/);
    assert.doesNotMatch(s.status.textContent, /Please send again/);
    assert.equal(s.requests.length, 1);
    assert.equal(s.form.resets, 0);
    assert.equal(s.button.disabled, false);
    assert.equal(s.events.length, 0);
  }
});

test('a late receipt preserves edits made after submission and identifies them as unsent', async () => {
  const edits = { name: 'Changed', email: 'updated@example.test', phone: '123', enquiryType: 'Other', message: 'Later edit' };
  for (const [field, value] of Object.entries(edits)) {
    let resolve;
    const waiting = new Promise(r => { resolve = r; });
    const s = setup(() => waiting, { payload: { phone: '', enquiryType: 'Consultation' } });
    const pending = s.submit();
    s.payload[field] = value;
    resolve({ ok: true, json: async () => ({ ok: true, accepted: true }) });
    await pending;
    assert.notEqual(JSON.parse(s.requests[0].options.body)[field], value);
    assert.equal(s.form.resets, 0, field);
    assert.match(s.status.textContent, /changes you made while sending were not sent/i);
    assert.equal(s.status.className, 'la-form-status sent');
    assert.equal(s.button.disabled, true);
    assert.equal(s.check.hidden, true);
    assert.equal(s.form.botResets, 1);
    await s.submit();
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 1);
    assert.equal(JSON.stringify(s.events).includes(value), false);
  }
});

test('edits after a locked receipt are identified as unsent without resubmitting or counting another lead', async () => {
  for (const name of ['name', 'email', 'phone', 'enquiryType', 'message']) {
    const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) });
    await s.submit();
    const receipt = s.status.textContent;
    const edit = (field, type) => s.handlers[type]?.({ target: { name: field } });
    edit('pageUrl', 'input');
    assert.equal(s.status.textContent, receipt);
    s.payload[name] = 'Later correction';
    edit(name, name === 'enquiryType' ? 'change' : 'input');
    assert.match(s.status.textContent, /previous enquiry was received.*changes have not been sent.*contact Astrid/i, name);
    await s.submit();
    assert.equal(s.payload[name], 'Later correction');
    assert.equal(s.button.disabled, true);
    assert.equal(s.check.hidden, true);
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 1);
    assert.equal(s.form.resets, 1);
  }
});

test('typing before confirmation or after a connection error never implies receipt', async () => {
  const s = setup(async () => { throw Error('offline'); });
  const pending = s.submit();
  const sending = s.status.textContent;
  s.handlers.input?.({ target: { name: 'message' } });
  assert.equal(s.status.textContent, sending);
  await pending;
  s.handlers.change?.({ target: { name: 'email' } });
  assert.match(s.status.textContent, /could not confirm.*before submitting again/i);
  assert.equal(s.events.length, 0);
  assert.equal(s.button.disabled, false);
});

test('a changed hidden value alone still clears the submitted enquiry', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) });
  const pending = s.submit();
  s.payload.pageUrl = 'https://example.invalid/';
  await pending;
  assert.equal(s.form.resets, 1);
  assert.match(s.status.textContent, /Your enquiry has been received/);
});

test('explicit pre-delivery failure tells the visitor that nothing was sent', async () => {
  const error = 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.';
  const s = setup({ ok: false, status: 503, json: async () => ({ error }) });
  await s.submit();
  assert.match(s.status.textContent, /No enquiry was sent/);
  assert.match(s.status.textContent, /Your details are still here/);
  assert.match(s.status.textContent, /Astrid/);
  assert.equal(s.status.className, 'la-form-status error');
  assert.equal(s.form.resets, 0);
  assert.equal(s.form.botResets, 1);
  assert.equal(s.button.disabled, false);
  assert.equal(s.events.length, 0);
  assert.equal(s.requests.length, 1);
});

test('a different status, ambiguous text or conflicting receipt cannot certify non-delivery', async () => {
  const error = 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.';
  for (const [status, body] of [
    [409, { error: 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.', accepted: true }],
    [502, { error }], [503, { error: error + ' Try again.' }],
    [503, { error, accepted: true }], [503, { error, ok: true }]
  ]) {
    const s = setup({ ok: false, status, json: async () => body });
    await s.submit();
    assert.match(s.status.textContent, /contact Astrid .* before submitting again/);
    assert.doesNotMatch(s.status.textContent, /No enquiry was sent/);
    assert.equal(s.form.resets, 0);
    assert.equal(s.events.length, 0);
    assert.equal(s.requests.length, 1);
  }
});

for (const [code, body] of [
  [200, { ok: true, accepted: true, error: 'Delivery failed.' }],
  [200, { ok: true, accepted: false, error: 'Please submit again.' }],
  [422, { error: 'Please submit again.', accepted: true }],
  [400, { error: 'Please submit again.', ok: true }]
]) test('mixed ' + code + ' reply with ' + JSON.stringify(body) + ' never claims receipt or asks for a retry', async () => {
  const s = setup({ ok: code === 200, status: code, json: async () => body });
  await s.submit();
  assert.equal(s.events.length, 0);
  assert.equal(s.form.resets, 0);
  assert.equal(s.requests.length, 1);
  assert.equal(s.form.botResets, 1);
  assert.equal(s.button.disabled, false);
  assert.equal(s.status.className, 'la-form-status error');
  assert.match(s.status.textContent, /contact Astrid .* before submitting again/);
  assert.doesNotMatch(s.status.textContent, /Please submit again|has been received/);
});

for (const phase of ['headers', 'body']) test('a long wait for ' + phase + ' gives a contact option without resending', async () => {
  let finish;
  const waiting = new Promise(resolve => { finish = resolve; });
  const s = setup(phase === 'headers' ? () => waiting : { ok: true, json: () => waiting });
  const pending = s.submit();
  await new Promise(resolve => setImmediate(resolve));
  s.payload.message = 'Edits while waiting';
  assert.equal(JSON.parse(s.requests[0].options.body).message, 'Mock enquiry');
  assert.match(s.status.textContent, /Sending your enquiry/);
  assert.match(s.status.textContent, /edits made while you wait are not included/i);
  for (const [fn, ms] of s.timers) {
    assert.equal(ms, 30000);
    s.timers.delete(fn);
    fn();
  }
  assert.match(s.status.textContent, /still waiting.*contact Astrid/i);
  assert.match(s.status.textContent, /edits made while you wait are not included/i);
  assert.doesNotMatch(s.status.textContent, /received|failed|try again/i);
  assert.equal(s.button.disabled, true);
  assert.equal(s.form.botResets, 0);
  assert.equal(s.form.resets, 0);
  assert.equal(s.events.length, 0);
  await s.submit();
  assert.equal(s.requests.length, 1);
  if (phase === 'headers') finish({ ok: false, status: 502, json: async () => ({}) });
  else finish({ ok: true, accepted: true });
  await pending;
  assert.equal(s.form.resets, 0);
  assert.equal(s.form.botResets, 1);
  assert.equal(s.requests.length, 1);
  if (phase === 'headers') {
    assert.match(s.status.textContent, /could not confirm/);
    assert.equal(s.events.length, 0);
  } else {
    assert.match(s.status.textContent, /original enquiry was received.*were not sent/);
    assert.equal(s.events.length, 1);
  }
});

test('a prompt receipt or connection error cancels delayed status updates', async () => {
  for (const reply of [{ ok: true, json: async () => ({ ok: true, accepted: true }) }, () => { throw Error('offline'); }]) {
    const s = setup(reply);
    await s.submit();
    assert.equal(s.timers.size, 0);
    assert.match(s.status.textContent, /has been received|could not confirm/);
  }
});

for (const name of ['name', 'message']) {
  test('correcting a blank ' + name + ' restores previous help without submitting', async () => {
    const s = setup(null, { payload: { [name]: ' ' } });
    const field = s.form.querySelector('[name="' + name + '"]');
    const help = name === 'message' ? 'la-enquiry-message-help' : null;
    if (help) field.setAttribute('aria-describedby', help);
    await s.submit();
    s.handlers.input({ target: { name: 'email', value: 'other@example.test' } });
    s.handlers.input({ target: Object.assign(field, { name, value: '  ' }) });
    assert.match(s.status.textContent, /Please enter/);
    const invalid = field.getAttribute('aria-invalid');
    const description = field.getAttribute('aria-describedby');
    s.handlers.input({ target: Object.assign(field, { value: ' Updated ' }) });
    assert.equal(s.status.textContent, '');
    assert.equal(s.status.hidden, false);
    assert.equal(s.status.className, 'la-form-status');
    assert.equal(s.status.style.position, 'absolute');
    assert.equal(invalid, 'true');
    assert.equal(description, help ? help + ' la-form-status' : 'la-form-status');
    assert.equal(field.getAttribute('aria-invalid'), null);
    assert.equal(field.getAttribute('aria-describedby'), help);
    assert.equal(s.requests.length + s.events.length + s.form.resets + s.form.botResets, 0);
  });
}

test('correcting a field after delivery uncertainty retains the contact-first notice', async () => {
  const s = setup(async () => { throw Error('offline'); });
  await s.submit();
  s.handlers.input({ target: { name: 'message', value: 'Updated' } });
  assert.match(s.status.textContent, /before submitting again/);
  assert.equal(s.status.hidden, false);
  assert.equal(s.requests.length, 1);
});

test('an uncertain receipt distinguishes unsent corrections from the original request', async () => {
  for (const response of [
    { ok: false, status: 502, json: async () => ({ error: 'Unavailable' }) },
    async () => { throw Error('offline'); }, { ok: true, json: async () => ({}) }
  ]) {
    for (const field of ['email', 'pageUrl']) {
      const s = setup(response);
      const original = s.payload.email;
      const pending = s.submit();
      s.payload[field] = field === 'email' ? 'changed@invalid.test' : 'https://example.invalid/';
      await pending;
      assert.equal(s.requests.length, 1);
      assert.equal(JSON.parse(s.requests[0].options.body).email, original);
      assert.match(s.status.textContent, /could not confirm.*before submitting again/);
      assert.equal(s.status.textContent.includes('Changes you made while waiting were not sent.'), field === 'email');
      assert.equal(s.events.length + s.form.resets, 0);
    }
  }
});

for (const error of [
  'The enquiry form is not configured yet. Please try again later.',
  'The security check is temporarily unavailable. Please contact the clinic directly.'
]) {
  test('only the exact unavailable response identifies an unsent attempt: ' + error, async () => {
    const s = setup({ ok: false, status: 503, json: async () => ({ error }) });
    await s.submit();
    assert.match(s.status.textContent, /This attempt was not sent/);
    assert.match(s.status.textContent, /contact Astrid/);
    assert.doesNotMatch(s.status.textContent, /try again/i);
    assert.equal(s.form.resets, 0);
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 0);
    for (const [status, body] of [[502, { error }], [503, { error, accepted: true }], [503, { error: error + ' ' }]]) {
      const other = setup({ ok: false, status, json: async () => body });
      await other.submit();
      assert.match(other.status.textContent, /before submitting again/);
    }
  });
}

for (const [label, response] of [
  ['unconfirmed', async () => { throw Error('offline'); }],
  ['duplicate', { ok: false, status: 409, json: async () => ({ error: 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.' }) }]
]) {
  test(label + ' advice survives a locally blocked edit and correction', async () => {
    const s = setup(response);
    await s.submit();
    for (const name of ['message', 'name']) {
      s.payload[name] = ' ';
      await s.submit();
      assert.match(s.status.textContent, /Please enter/);
      assert.match(s.status.textContent, /check.*earlier enquiry/i);
      const field = s.form.querySelector('[name="' + name + '"]');
      field.value = s.payload[name] = 'Correction';
      s.handlers.input({ target: field });
      assert.equal(s.status.hidden, false);
      assert.doesNotMatch(s.status.textContent, /Please enter/);
      assert.match(s.status.textContent, /check.*earlier enquiry/i);
    }
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length + s.form.resets, 0);
  });
}

for (const [status, error] of [
  [429, 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.'],
  [422, 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'],
  [503, 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.'],
  [400, 'Please provide a valid email address.']
]) {
  test('a rejected follow-up cannot resolve an earlier uncertain receipt: ' + status, async () => {
    let attempts = 0;
    const next = async () => {
      if (++attempts === 1) throw Error('no receipt');
      if (attempts === 2) return { ok: false, status, json: async () => ({ error }) };
      return { ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) };
    };
    const s = setup(next);
    await s.submit();
    await s.submit();
    const warning = s.status.textContent;
    assert.match(warning, /check whether your earlier enquiry arrived/);
    if (status === 429) {
      assert.match(warning, /This attempt was not sent/);
      assert.match(warning, /wait at least 15 minutes/);
      assert.doesNotMatch(warning, /or contact/i);
    } else {
      assert.match(warning, status === 400 ? /valid email/ : /security check/i);
    }
    assert.doesNotMatch(warning, /No enquiry was sent|and submit again|try a fresh check/i);
    assert.equal(s.events.length, 0);
    assert.equal(s.requests.length, 2);
    await s.submit();
    assert.match(s.status.textContent, /has been received/);
    assert.doesNotMatch(s.status.textContent, /earlier enquiry/);
    assert.equal(s.events.length, 1);
  });
}

test('the status is available before the first update and remains available after correction', async () => {
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) },
    { payload: { message: ' ' } });
  assert.equal(s.status.hidden, false);
  assert.equal(s.status['aria-atomic'], 'true');
  assert.equal(s.status.writes.filter(w => w.value).length, 0);
  await s.submit();
  const field = s.form.querySelector('[name="message"]');
  s.payload.message = 'Corrected';
  s.handlers.input({ target: Object.assign(field, { name: 'message', value: s.payload.message }) });
  await s.submit();
  const updates = s.status.writes.filter(w => w.value);
  assert.equal(updates.length, 3);
  assert.match(updates[0].value, /Please enter/);
  assert.match(updates[1].value, /Sending/);
  assert.match(updates[2].value, /has been received/);
  for (const update of updates) {
    assert.equal(update.hidden, false);
    assert.notEqual(update.position, 'absolute');
  }
  assert.equal(s.requests.length, 1);
  assert.equal(s.events.length, 1);
});

test('native fallback leaves the empty status alone', () => {
  const s = setup(null, { noReportValidity: true });
  assert.equal(s.status.hidden, true);
  assert.equal(s.status.writes.length, 0);
  assert.equal(s.handlers.submit, undefined);
});

for (const failure of ['read', 'reset']) {
  test('a failed post-receipt ' + failure + ' keeps the receipt and button consistent', async () => {
    for (const accepted of [true, false]) {
      const s = setup({ ok: true, json: async () => {
        if (failure === 'read') s.context.FormData = class { constructor() { throw new Error('Cannot reread form'); } };
        else s.form.reset = () => { throw new Error('Cannot reset form'); };
        return { ok: true, accepted };
      } });
      await s.submit();
      await s.submit();
      assert.equal(s.button.textContent, 'Enquiry received');
      assert.match(s.status.textContent, /received.*not an appointment confirmation.*contact Astrid/i);
      assert.equal(s.requests.length, 1);
      assert.equal(s.events.length, accepted ? 1 : 0);
      assert.equal(s.form.resets, 0);
      assert.equal(s.form.botResets, 1);
    }
  });
}

test('correcting a local field keeps the last wait advice until another response', async () => {
  for (const earlier of [false, true]) {
    const replies = [
      { ok: false, status: 429, json: async () => ({ error: 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.' }) },
      { ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) }
    ];
    if (earlier) replies.unshift({ ok: false, status: 502, json: async () => ({}) });
    const s = setup(async () => replies.shift());
    const send = s.submit;
    const read = () => s.status.textContent;
    const inputs = s.payload;
    await send();
    if (earlier) await send();
    assert.match(read(), /15 minutes/);
    for (const name of ['message', 'name']) {
      inputs[name] = ' ';
      await send();
      assert.match(read(), /Please enter/);
      assert.match(read(), /15 minutes/);
      inputs[name] = 'Corrected';
      const field = s.form.querySelector('[name="' + name + '"]');
      s.handlers.input({ target: Object.assign(field, { name, value: inputs[name] }) });
      assert.doesNotMatch(read(), /Please enter/);
      assert.match(read(), /15 minutes/);
      assert.equal(/earlier enquiry/.test(read()), earlier);
    }
    assert.equal(s.requests.length, earlier ? 2 : 1);
    assert.equal(s.events.length, 0);
    await send();
    assert.match(read(), /has been received/);
    assert.doesNotMatch(read(), /15 minutes|earlier enquiry/);
    assert.equal(s.events.length, 1);
  }
});

test('a local read failure explains that nothing was sent this time without erasing earlier advice', async () => {
  for (const earlier of [false, true]) {
    const replies = [
      { ok: false, status: 502, json: async () => ({}) },
      { ok: false, status: 429, json: async () => ({ error: 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.' }) },
      { ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) }
    ];
    const readFailure = { active: !earlier };
    const s = setup(async () => replies.shift(), { readFailure });
    const send = s.submit;
    const read = () => s.status.textContent;
    const fields = s.payload;
    await send();
    if (earlier) {
      await send();
      readFailure.active = true;
      await send();
    }
    assert.match(read(), /This attempt was not sent/);
    assert.match(read(), /contact the clinic/i);
    assert.doesNotMatch(read(), /Private form read error/);
    assert.equal(/earlier enquiry/.test(read()), earlier);
    assert.equal(/15 minutes/.test(read()), earlier);
    assert.equal(s.requests.length, earlier ? 2 : 0);
    assert.equal(s.events.length, 0);
    assert.equal(s.form.resets, 0);
    assert.equal(s.button.disabled, false);
    assert.equal(fields.message, 'Mock enquiry');
    if (!earlier) {
      readFailure.active = false;
      replies.splice(0, 2);
      await send();
      assert.equal(s.requests.length, 1);
      assert.equal(s.events.length, 1);
    }
  }
});

test('a failed check cannot replace an earlier wait notice with instructions to resubmit', async () => {
  for (const earlier of [false, true]) {
    const replies = [
      [429, 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.'],
      [422, 'Please complete the security check before submitting your enquiry.'],
      [422, 'The security check expired or was unsuccessful. Please complete a fresh check and submit again.'],
      [503, 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.']
    ].map(([status, error]) => ({ ok: false, status, json: async () => ({ error }) }));
    if (earlier) replies.unshift({ ok: false, status: 502, json: async () => ({}) });
    replies.push({ ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) });
    const s = setup(async () => replies.shift());
    const send = s.submit;
    const read = () => s.status.textContent;
    const inputs = s.payload;
    await send();
    const originalMessage = inputs.message;
    if (earlier) await send();
    assert.match(read(), /15 minutes/);
    for (let i = 0; i < 3; i++) {
      await send();
      assert.match(read(), /security check/i);
      assert.match(read(), /15 minutes/);
      assert.doesNotMatch(read(), /last submission attempt|submit again|try a fresh check/i);
      assert.equal(/earlier enquiry/.test(read()), earlier);
      assert.equal(inputs.message, originalMessage);
      assert.equal(s.events.length, 0);
    }
    assert.equal(s.requests.length, earlier ? 5 : 4);
    await send();
    assert.match(read(), /has been received/);
    assert.doesNotMatch(read(), /15 minutes|earlier enquiry/);
    assert.equal(s.events.length, 1);
  }
});

test('a correction rejected before the limit check does not cancel or restart an earlier wait', async () => {
  for (const earlier of [false, true]) {
    const corrections = [
      [400, 'Please provide a valid email address.', /valid email/],
      [400, 'Invalid enquiry format or size.', /format or size/],
      [403, 'Please submit your enquiry from the clinic website.', /clinic website/],
      [413, 'Invalid enquiry format or size.', /format or size/],
      [422, 'This message contains a promotional link that cannot be submitted. Please remove it or contact the clinic using the contact details below.', /promotional link/],
      [503, 'The enquiry form is not configured yet. Please try again later.', /form is unavailable/],
      [409, 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.', /similar enquiry/],
      [400, 'Please provide your name, email and enquiry message.', /provide your name/]
    ];
    const replies = [
      [429, 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.'],
      ...corrections
    ].map(([status, error]) => ({ ok: false, status, json: async () => ({ error }) }));
    if (earlier) replies.unshift({ ok: false, status: 502, json: async () => ({}) });
    replies.push({ ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) });
    const s = setup(async () => replies.shift());
    const send = s.submit;
    const read = () => s.status.textContent;
    const inputs = s.payload;
    await send();
    if (earlier) await send();
    assert.match(read(), /15 minutes/);
    let checkFirst = earlier;
    for (const [status, , prompt] of corrections) {
      inputs.phone = 'Corrected';
      await send();
      if (status === 409) checkFirst = true;
      assert.match(read(), prompt);
      assert.match(read(), /15 minutes have passed since the earlier wait notice/);
      assert.doesNotMatch(read(), /last submission attempt/);
      assert.equal(/earlier enquiry/.test(read()), checkFirst);
      assert.equal(inputs.phone, 'Corrected');
      assert.equal(s.events.length, 0);
    }
    inputs.message = ' ';
    await send();
    assert.match(read(), /Please enter.*15 minutes/);
    assert.match(read(), /earlier enquiry/);
    assert.equal(s.requests.length, corrections.length + (earlier ? 2 : 1));
    inputs.message = 'Different enquiry';
    await send();
    assert.match(read(), /has been received/);
    assert.doesNotMatch(read(), /15 minutes|earlier enquiry/);
    assert.equal(s.events.length, 1);
  }
});

test('native contact return is conditional, survives local corrections and never replays a request', async () => {
  const location = new URL('https://lymphedasia.com/contact/?form-error=1');
  const s = setup({ ok: true, json: async () => ({ ok: true, accepted: true }) },
    { window: { location }, payload: { message: '  ' } });
  const advice = s.status.textContent;
  assert.match(advice, /^If .*no confirmation.*contact the clinic before sending again/i);
  assert.doesNotMatch(advice, /received|not sent|still here|form-error/);
  assert.equal(s.status.hidden, false);
  assert.equal(s.status.style.position, '');
  await s.submit();
  assert.ok(s.status.textContent.includes(advice));
  s.payload.message = 'Updated question';
  const field = s.form.querySelector('[name="message"]');
  field.value = s.payload.message;
  s.handlers.input({ target: field });
  assert.equal(s.status.textContent, advice);
  assert.equal(s.requests.length, 0);
  assert.equal(s.events.length, 0);
  await s.submit();
  assert.equal(s.requests.length, 1);
  assert.equal(s.events.length, 1);
  assert.equal(s.events[0][2].page_location, 'https://lymphedasia.com/contact/');
  assert.doesNotMatch(s.status.textContent, /before sending again/);
});

test('ordinary visits and unrelated return flags do not infer earlier contact', () => {
  for (const path of ['/contact/', '/contact/?form-error=0', '/contact/?other=form-error=1', '/?form-error=1#enquiry']) {
    const s = setup(null, { window: { location: new URL(path, 'https://lymphedasia.com') } });
    assert.equal(s.status.textContent, '');
    assert.equal(s.events.length, 0);
    assert.equal(s.requests.length, 0);
  }
});
