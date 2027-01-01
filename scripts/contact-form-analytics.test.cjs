const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function loadModule(path, globals, requireModule = require) {
  const output = ts.transpileModule(fs.readFileSync(path, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX }
  }).outputText;
  const exports = {};
  vm.runInNewContext(output, { exports, require: requireModule, ...globals }, { filename: path });
  return exports;
}

const location = {
  hostname: 'www.drjeremysun.com',
  origin: 'https://www.drjeremysun.com',
  pathname: '/plastic-surgeon-singapore',
  href: 'https://www.drjeremysun.com/plastic-surgeon-singapore?email=example%40invalid.test#private-note'
};

function tracker(browser) {
  return loadModule('app/contactAnalytics.ts', browser ? { window: browser } : {}).trackAcceptedEnquiry;
}

test('accepted lead emits one fixed event with no query, fragment or input category', () => {
  const calls = [];
  tracker({ location, gtag: (...args) => calls.push(args) })(true, { accepted: true });
  assert.equal(calls.length, 1);
  const [command, event, params] = calls[0];
  assert.equal(command, 'event');
  assert.equal(event, 'generate_lead');
  assert.deepEqual(JSON.parse(JSON.stringify(params)), {
    event_category: 'enquiry',
    method: 'drjeremysun_contact_form',
    page_location: 'https://www.drjeremysun.com/plastic-surgeon-singapore'
  });
});

test('HTTP rejection, honeypot, missing and non-boolean acknowledgements emit nothing', () => {
  const calls = [];
  const track = tracker({ location, gtag: (...args) => calls.push(args) });
  for (const [ok, data] of [[false, { accepted: true }], [true, { accepted: false }], [true, null], [true, {}], [true, { accepted: 'true' }]]) {
    track(ok, data);
  }
  assert.equal(calls.length, 0);
});

test('SSR, absent analytics and previews do not emit or throw', () => {
  assert.doesNotThrow(() => tracker()(true, { accepted: true }));
  assert.doesNotThrow(() => tracker({ location })(true, { accepted: true }));
  const calls = [];
  tracker({ location: { ...location, hostname: 'preview.vercel.app' }, gtag: (...args) => calls.push(args) })(true, { accepted: true });
  assert.equal(calls.length, 0);
});

test('analytics exception is contained', () => {
  assert.doesNotThrow(() => tracker({ location, gtag: () => { throw new Error('mock analytics unavailable'); } })(true, { accepted: true }));
});

async function submit({ overlappingSubmit, readFailure, cleanupFailure, fetchResponse, editAfterReceipt, initialFields, slowPhase, navigateDuringReceipt, navigateBeforeSubmit, routeUnavailable = false, hydrate = false, missingApi, pendingEdit, responseOk = true, responseStatus = responseOk ? 200 : 502, extraFields = {}, acknowledgementOk = true, accepted = true, invalidJson = false, missingAcknowledgement = false, networkError = false, analyticsThrows = false, errorMessage = 'Mock rejection' } = {}) {
  const states = [[], [], [], [], [], [], []];
  const events = [];
  const requests = [];
  let resets = 0;
  let botResets = 0;
  let hook = 0;
  const timers = new Map();
  function advanceWait(phase) {
    if (slowPhase !== phase) return;
    for (const [fn, ms] of timers) {
      assert.equal(ms, 30000);
      timers.delete(fn);
      fn();
    }
  }
  const browser = {
    setTimeout(fn, ms) { timers.set(fn, ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
    location: { ...location }, gtag: (...args) => { if (analyticsThrows) throw new Error('mock analytics unavailable'); events.push(args); } };
  const analytics = loadModule('app/contactAnalytics.ts', { window: browser });
  const effects = [];
  const inFlightRef = { current: false };
  const fakeReact = {
    useRef: () => inFlightRef,
    useEffect: (effect) => effects.push(effect),
    useId: () => 'enquiry-message-test',
    useState: (initial) => { const index = hook++; return [states[index].at(-1) ?? initial, (value) => states[index].push(value)]; }
  };
  const element = (type, props) => ({ type, props });
  class MockFormData {
    constructor(form) {
      if (readFailure?.active) throw new Error('Private form read error');
      if (cleanupFailure === 'read' && requests.length) throw new Error('Cannot reread form');
      this.fields = { ...form.fields };
    }
    get(name) { return this.fields[name] ?? null; }
    entries() { return Object.entries(this.fields)[Symbol.iterator](); }
  }
  if (missingApi === 'entries' || missingApi === 'get') delete MockFormData.prototype[missingApi];
  const focused = [];
  const form = {
    querySelector: selector => ({ focus: () => focused.push(selector) }),
    dispatchEvent: (event) => { if (event.type === 'enquiry-bot-reset') botResets++; },
    fields: { name: 'Synthetic test', email: 'example@invalid.test', message: 'Mock only', enquiryType: 'Lymphedema / LVA surgery', website: '', ...initialFields },
    reset: () => {
      if (cleanupFailure === 'reset') throw new Error('Cannot reset form');
      resets++;
      if (cleanupFailure === 'cancelled') return;
      Object.assign(form.fields, { name: '', email: '', phone: '', message: '' });
    }
  };
  const missingGlobals = {};
  if (missingApi === 'fetch') missingGlobals.fetch = undefined;
  if (missingApi === 'FormData') missingGlobals.FormData = undefined;
  if (missingApi === 'fromEntries') missingGlobals.Object = Object.assign(Object.create(Object), { fromEntries: undefined });
  const component = loadModule('app/ContactForm.tsx', {
    window: browser,
    FormData: MockFormData,
    Event,
    fetch: async (url, options) => {
      requests.push({ url, options });
      advanceWait('headers');
      if (fetchResponse) return fetchResponse();
      if (networkError) throw new Error('mock network unavailable');
      return { ok: responseOk, status: responseStatus, json: async () => {
        advanceWait('body');
        if (invalidJson) throw new Error('mock invalid JSON');
        if (missingAcknowledgement) return {};
        return responseOk ? { ok: acknowledgementOk, accepted, ...extraFields } : { error: errorMessage, ...extraFields };
      } };
    },
    ...missingGlobals
  }, (name) => {
    if (name === 'react') return fakeReact;
    if (name === 'next/navigation') return { usePathname: () => routeUnavailable ? null : browser.location.pathname };
    if (name === 'react/jsx-runtime') return { jsx: element, jsxs: element };
    if (name === './contactAnalytics') return analytics;
    if (name === './EnquiryBotCheck') return { __esModule: true, default: 'mock-bot-check' };
    throw new Error(`Unexpected module: ${name}`);
  }).default;
  let rendered = component({});
  if (hydrate) {
    for (const effect of effects) effect();
    hook = 0;
    rendered = component({});
    const source = rendered.props.children.find(node => node?.props?.name === 'pageUrl');
    form.fields.pageUrl = source.props.value;
  }
  if (navigateBeforeSubmit) {
    browser.location.pathname = navigateBeforeSubmit;
    browser.location.href = browser.location.origin + navigateBeforeSubmit + '?private=example#note';
  }
  let prevented = false;
  const pending = rendered.props.onSubmit({ preventDefault: () => { prevented = true; }, currentTarget: form });
  if (navigateDuringReceipt) {
    browser.location.pathname = navigateDuringReceipt;
    browser.location.href = browser.location.origin + navigateDuringReceipt + '?private=example#note';
  }
  const sendingButton = rerender().find(node => node?.type === 'button').props;
  if (pendingEdit) Object.assign(form.fields, pendingEdit);
  let secondPrevented = false;
  let duplicate;
  if (overlappingSubmit) {
    const secondEvent = { preventDefault: () => { secondPrevented = true; }, currentTarget: form };
    if (overlappingSubmit === 'same render') duplicate = rendered.props.onSubmit(secondEvent);
    else {
      hook = 0;
      duplicate = component({}).props.onSubmit(secondEvent);
    }
  }
  await pending;
  await duplicate;
  if (editAfterReceipt) {
    hook = 0;
    const receipt = component({});
    function findField(node) {
      if (Array.isArray(node)) return node.map(findField).find(Boolean);
      if (node?.props?.name === editAfterReceipt) return node.props;
      if (node?.props) return findField(node.props.children);
    }
    const field = findField(receipt.props.children);
    form.fields[editAfterReceipt] = 'Changed after receipt';
    field.onChange?.({ target: { name: editAfterReceipt, value: form.fields[editAfterReceipt] } });
  }
  assert.equal(timers.size, 0);
  function rerender() {
    hook = 0;
    return component({}).props.children;
  }
  function resubmit(preventDefault = () => {}) {
    hook = 0;
    return component({}).props.onSubmit({ preventDefault, currentTarget: form });
  }
  return { form, resubmit, rerender, sendingButton, focused, states, events, requests, resets, botResets, prevented, secondPrevented, formProps: rendered.props };
}

for (const [field, value] of [['name', '   '], ['message', '\n \t\n']]) {
  test('a blank ' + field + ' is corrected before sending or refreshing the security check', async () => {
    const result = await submit({ initialFields: { [field]: value } });
    assert.equal(result.prevented, true);
    assert.equal(result.requests.length, 0);
    assert.equal(result.botResets, 0);
    assert.equal(result.resets, 0);
    assert.equal(result.events.length, 0);
    assert.deepEqual(result.states[0], ['error']);
    assert.ok(result.states[1].at(-1).includes(field));
    assert.deepEqual(result.focused, ['[name="' + field + '"]']);
  });
}

test('a padded name and multiline message are checked without rewriting them', async () => {
  const initialFields = { name: '  Example  ', message: '\n  Line one\nLine two  ' };
  const result = await submit({ initialFields });
  assert.equal(result.requests.length, 1);
  const body = JSON.parse(result.requests[0].options.body);
  assert.equal(body.name, initialFields.name);
  assert.equal(body.message, initialFields.message);
  assert.equal(result.states[0].at(-1), 'sent');
});

test('initial HTML source supplies canonical guide context for native fallback', async () => {
  const result = await submit({ missingApi: 'fetch' });
  const source = result.formProps.children.find(node => node?.props?.name === 'pageUrl');
  assert.equal(source.props.value, location.origin + location.pathname);
  assert.equal(result.prevented, false);
  assert.equal(result.requests.length, 0);
  const unavailable = await submit({ missingApi: 'fetch', routeUnavailable: true });
  assert.equal(unavailable.formProps.children.find(node => node?.props?.name === 'pageUrl').props.value, '');
});

test('enhanced enquiry captures the current page even if the hidden field is stale', async () => {
  const path = '/breast-augmentation-singapore';
  const result = await submit({ hydrate: true, navigateBeforeSubmit: path });
  const expected = location.origin + path;
  assert.equal(result.requests.length, 1);
  assert.equal(JSON.parse(result.requests[0].options.body).pageUrl, expected);
  assert.equal(result.events[0][2].page_location, expected);
});

test('hydrated source keeps the procedure path without passing query or fragment to the clinic', async () => {
  const { requests, formProps } = await submit({ hydrate: true });
  const source = formProps.children.find(node => node?.props?.name === 'pageUrl');
  const expected = location.origin + location.pathname;
  assert.equal(source.props.value, expected);
  assert.equal(JSON.parse(requests[0].options.body).pageUrl, expected);
});

test('an accepted enquiry keeps the submitting page after client-side navigation while waiting', async () => {
  const result = await submit({ hydrate: true, navigateDuringReceipt: '/breast-augmentation-singapore' });
  const source = location.origin + location.pathname;
  assert.equal(result.requests.length, 1);
  assert.equal(JSON.parse(result.requests[0].options.body).pageUrl, source);
  assert.equal(result.events.length, 1);
  assert.equal(result.events[0][2].page_location, source);
  assert.equal(result.states[0].at(-1), 'sent');
});

test('navigation during a non-accepted receipt does not emit a lead', async () => {
  for (const outcome of [{ accepted: false }, { responseOk: false }, { networkError: true }]) {
    const result = await submit({ hydrate: true, navigateDuringReceipt: '/breast-augmentation-singapore', ...outcome });
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 0);
  }
});

function findInput(node, name) {
  if (Array.isArray(node)) return node.map(child => findInput(child, name)).find(Boolean);
  if (['input', 'textarea'].includes(node?.type) && node.props.name === name) return node.props;
  if (node?.props) return findInput(node.props.children, name);
}

test('native name check keeps blank names on the form without restricting scripts or punctuation', async () => {
  const { formProps, prevented } = await submit({ missingApi: 'fetch' });
  assert.equal(prevented, false);
  const name = findInput(formProps.children, 'name');
  assert.equal(name.required, true);
  const pattern = name.pattern ? new RegExp('^(?:' + name.pattern + ')$', 'v') : null;
  for (const value of ['   ', '\t', '\u00a0', '\u3000', '林', ' محمد ', 'சூரியா', 'Anne-Marie O’Neill']) {
    assert.equal(!pattern || pattern.test(value), !!value.trim(), JSON.stringify(value));
  }
});

test('native email constraint catches a missing domain suffix even without the enhanced handler', async () => {
  const { formProps } = await submit({ missingApi: 'fetch' });
  const email = findInput(formProps.children, 'email');
  assert.equal(email.type, 'email');
  assert.equal(email.required, true);
  assert.match(email.title, /name@example\.com/);
  // Native type=email allows a single domain label; the clinic endpoint does not.
  const pattern = new RegExp('^(?:' + email.pattern + ')$', 'u');
  for (const address of ['name@example', 'first.last@example']) assert.equal(pattern.test(address), false);
  for (const address of ['name@example.com', 'first.last+tag@sub.example.sg']) assert.equal(pattern.test(address), true);
});

test('actual form has a native POST fallback with fixed private-data-free receipt URLs', async () => {
  const { formProps, prevented } = await submit();
  assert.equal(prevented, true);
  assert.equal(formProps.method, 'post');
  assert.equal(formProps.action, '/api/contact');
  const hidden = formProps.children.filter(node => node?.type === 'input' && node.props.type === 'hidden');
  const field = name => hidden.find(node => node.props.name === name)?.props.value;
  assert.equal(field('redirectSuccess'), 'https://www.drjeremysun.com/enquiry-response/received');
  assert.equal(field('redirectError'), 'https://www.drjeremysun.com/enquiry-response/unconfirmed');
  for (const name of ['redirectSuccess', 'redirectError']) {
    const url = new URL(field(name));
    assert.equal(url.search, '');
    assert.equal(url.hash, '');
  }
});

for (const missingApi of ['fetch', 'FormData', 'entries', 'get', 'fromEntries']) {
  test('native POST stays available without ' + missingApi, async () => {
    const result = await submit({ missingApi });
    assert.equal(result.prevented, false);
    assert.equal(result.requests.length, 0);
    assert.equal(result.events.length, 0);
    assert.equal(result.resets, 0);
    assert.equal(result.botResets, 0);
    assert.ok(result.states.every(history => history.length === 0));
  });
}

test('actual component retains the accepted receipt when analytics throws', async () => {
  const result = await submit({ analyticsThrows: true });
  assert.deepEqual(result.states[0], ['sending', 'sent']);
  assert.match(result.states[1].at(-1), /Your enquiry has been received/);
  assert.equal(result.resets, 1);
  assert.equal(result.requests.length, 1);
  assert.equal(result.botResets, 1);
});

test('receipt preserves unsent edits without changing the submitted enquiry or sending again', async () => {
  const edits = { name: 'Corrected', email: 'new@invalid.test', phone: '123', enquiryType: 'Aesthetic surgery', message: 'Later edit' };
  for (const [field, value] of Object.entries(edits)) {
    const result = await submit({ pendingEdit: { [field]: value } });
    assert.equal(result.requests.length, 1);
    assert.notEqual(JSON.parse(result.requests[0].options.body)[field], value);
    assert.equal(result.resets, 0, field);
    assert.equal(result.states[0].at(-1), 'sent');
    assert.match(result.states[1].at(-1), /changes you made while sending were not sent/i);
    assert.equal(result.events.length, 1);
    assert.equal(result.botResets, 1);
  }
});

test('a changed hidden field alone does not keep the submitted details on screen', async () => {
  const result = await submit({ pendingEdit: { pageUrl: 'https://example.invalid/' } });
  assert.equal(result.resets, 1);
  assert.match(result.states[1].at(-1), /Your enquiry has been received/);
});

test('clinic payload retains enquiry category while analytics excludes it', async () => {
  const result = await submit();
  assert.equal(JSON.parse(result.requests[0].options.body).enquiryType, 'Lymphedema / LVA surgery');
  assert.equal(result.events.length, 1);
  assert.equal('enquiry_type' in result.events[0][2], false);
  assert.equal('name' in result.events[0][2], false);
  assert.equal('email' in result.events[0][2], false);
  assert.equal('message' in result.events[0][2], false);
});

test('explicit honeypot acknowledgement keeps generic receipt but no lead', async () => {
  const result = await submit({ accepted: false });
  assert.equal(result.events.length, 0);
  assert.equal(result.states[0].at(-1), 'sent');
  assert.match(result.states[1].at(-1), /Your enquiry has been received/);
  assert.equal(result.resets, 1);
  assert.equal(result.requests.length, 1);
});

test('unknown successful-response acknowledgement retains fields without receipt, lead or retry', async () => {
  for (const options of [{ invalidJson: true }, { missingAcknowledgement: true }, ...[null, 'true', 'false', 1, 0].map(accepted => ({ accepted }))]) {
    const result = await submit(options);
    assert.equal(result.events.length, 0);
    assert.equal(result.states[0].at(-1), 'error');
    assert.match(result.states[1].at(-1), /could not confirm that your enquiry was sent/);
    assert.match(result.states[1].at(-1), /Your details are still here/);
    assert.match(result.states[1].at(-1), /contact the clinic before submitting again/);
    assert.doesNotMatch(result.states[1].at(-1), /Your enquiry has been received/);
    assert.equal(result.resets, 0);
    assert.equal(result.botResets, 1);
    assert.equal(result.requests.length, 1);
  }
});

test('conflicting acknowledgements and connection loss do not confirm receipt or encourage resending', async () => {
  for (const options of [
    { acknowledgementOk: false }, { acknowledgementOk: 'true' }, { acknowledgementOk: null },
    { acknowledgementOk: false, accepted: false }, { networkError: true },
    { extraFields: { error: 'Delivery failed.' } },
    { accepted: false, extraFields: { error: 'Please submit again.' }, pendingEdit: { message: 'Edited' } }
  ]) {
    const result = await submit(options);
    assert.equal(result.states[0].at(-1), 'error');
    assert.match(result.states[1].at(-1), /contact the clinic before submitting again/);
    assert.equal(result.resets, 0);
    assert.equal(result.events.length, 0);
    assert.equal(result.requests.length, 1);
    assert.equal(result.botResets, 1);
  }
});

test('delivery and network failures retain fields and emit no lead', async () => {
  for (const options of [{ responseOk: false }, { networkError: true }]) {
    const result = await submit(options);
    assert.equal(result.events.length, 0);
    assert.equal(result.states[0].at(-1), 'error');
    assert.equal(result.resets, 0);
  }
});

test('unreadable failure keeps edits and cautions before another submission', async () => {
  for (const options of [
    { invalidJson: true }, { missingAcknowledgement: true },
    ...['   ', { message: 'Unavailable' }, ['Unavailable'], 'x'.repeat(401)].map(errorMessage => ({ errorMessage }))
  ]) {
    const result = await submit({ responseOk: false, pendingEdit: { message: 'Edited' }, ...options });
    assert.equal(result.states[0].at(-1), 'error');
    assert.match(result.states[1].at(-1), /could not confirm that your enquiry was sent/);
    assert.match(result.states[1].at(-1), /contact the clinic before submitting again/);
    assert.equal(result.resets, 0);
    assert.equal(result.botResets, 1);
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 0);
  }
});

test('ambiguous failures never invite a duplicate submission even with a short error', async () => {
  for (const [responseStatus, errorMessage, extraFields] of [
    [400, ' Please provide a valid email address. '],
    [400, 'Please submit again.'], [403, 'Retry now.'], [413, 'Enquiry received.'],
    [422, 'Please send again.'], [429, 'Submit now.'], [422, 'Please provide a valid email address.'],
    [500, 'Retry now.'], [502, 'Please send again.'], [503, 'Service unavailable. Please retry.'],
    [409, 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.', { accepted: true }],
    [409, 'Try again.'], [422, 'Please submit again.', { accepted: true }], [400, 'Retry.', { ok: true }]
  ]) {
    const result = await submit({ responseOk: false, responseStatus, errorMessage, extraFields, pendingEdit: { message: 'Edited' } });
    assert.match(result.states[1].at(-1), /contact the clinic before submitting again/);
    assert.equal(result.states[0].at(-1), 'error');
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 0);
    assert.equal(result.resets, 0);
    assert.equal(result.botResets, 1);
  }
});

test('a duplicate does not confirm delivery or forward corrected contact details', async () => {
  const result = await submit({
    responseOk: false, responseStatus: 409,
    errorMessage: 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.',
    initialFields: { phone: 'corrected' }, pendingEdit: { phone: 'changed again' }
  });
  const notice = result.states[1].at(-1);
  assert.match(notice, /This attempt was not sent/);
  assert.match(notice, /contact the clinic to check whether the earlier enquiry arrived or to update your details/);
  assert.equal(result.states[0].at(-1), 'error');
  assert.equal(result.requests.length, 1);
  assert.equal(result.resets, 0);
  assert.equal(result.events.length, 0);
  assert.equal(result.botResets, 1);
});

test('validation and security instructions still reach the visitor', async () => {
  for (const [responseStatus, errorMessage] of [
    [400, 'Please provide a valid email address.'],
    [422, 'Please complete the security check before submitting your enquiry.'],
    [429, 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.'],
    [503, 'The security check could not be verified. No enquiry was sent. Please try a fresh check or contact the clinic directly.']
  ]) {
    const result = await submit({ responseOk: false, responseStatus, errorMessage });
    assert.equal(result.states[1].at(-1), errorMessage);
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 0);
    assert.equal(result.resets, 0);
  }
});

test('provider uncertainty receipt reaches the actual form without reset, lead or retry', async () => {
  const errorMessage = 'We could not confirm that your enquiry was sent. Please contact the clinic before submitting again.';
  const result = await submit({ responseOk: false, accepted: false, errorMessage });
  assert.equal(result.states[1].at(-1), errorMessage);
  assert.equal(result.states[0].at(-1), 'error');
  assert.equal(result.resets, 0);
  assert.equal(result.events.length, 0);
  assert.equal(result.requests.length, 1);
});

function receiptModule() {
  const element = (type, props) => ({ type, props });
  return loadModule('app/enquiry-response/[status]/page.tsx', {}, name => {
    if (name === 'next/link') return { __esModule: true, default: 'a' };
    if (name === 'next/navigation') return { notFound: () => { throw new Error('mock 404'); } };
    if (name === 'react/jsx-runtime') return { jsx: element, jsxs: element };
    throw new Error(`Unexpected receipt dependency: ${name}`);
  });
}

function visibleText(node) {
  if (Array.isArray(node)) return node.map(visibleText).join(' ');
  if (node && typeof node === 'object') return visibleText(node.props?.children);
  return typeof node === 'string' ? node : '';
}

test('operational receipt routes are static, noindex, and have no lead emitter', async () => {
  const receipt = receiptModule();
  assert.equal(receipt.metadata.robots.index, false);
  assert.equal(receipt.dynamicParams, false);
  assert.deepEqual(JSON.parse(JSON.stringify(receipt.generateStaticParams())), [{ status: 'received' }, { status: 'unconfirmed' }]);
  const text = visibleText(await receipt.default({ params: Promise.resolve({ status: 'received' }) }));
  assert.match(text, /accepted by the enquiry service/);
  assert.match(text, /not an appointment confirmation/);
  assert.match(text, /opened this page directly/);
  assert.doesNotMatch(fs.readFileSync('app/enquiry-response/[status]/page.tsx', 'utf8'), /generate_lead|gtag|trackAcceptedEnquiry/);
});

test('unconfirmed receipt cautions before resubmission; unknown route cannot claim success', async () => {
  const receipt = receiptModule();
  const text = visibleText(await receipt.default({ params: Promise.resolve({ status: 'unconfirmed' }) }));
  assert.match(text, /contact the clinic before submitting again/);
  assert.doesNotMatch(text, /accepted by the enquiry service|Thank you for your enquiry/);
  await assert.rejects(receipt.default({ params: Promise.resolve({ status: 'unknown' }) }), /mock 404/);
});

test('slow confirmation gives a contact option and leaves the original request in control', async () => {
  for (const slowPhase of ['headers', 'body']) {
    const lateError = slowPhase === 'headers';
    const result = await submit({ slowPhase, networkError: lateError, pendingEdit: { message: 'Edited while waiting' } });
    assert.equal(result.requests.length, 1);
    assert.equal(result.resets, 0);
    assert.equal(result.botResets, 1);
    assert.deepEqual(result.states[0], ['sending', lateError ? 'error' : 'sent']);
    const messages = result.states[1];
    assert.equal(JSON.parse(result.requests[0].options.body).message, 'Mock only');
    assert.match(messages[0], /Please wait/);
    for (const notice of messages.slice(0, 2)) assert.match(notice, /edits made while you wait are not included/i);
    assert.match(messages[1], /still waiting.*do not send.*contact Astrid/i);
    assert.match(messages[2], lateError ? /could not confirm/ : /original enquiry was received.*were not sent/);
    assert.equal(result.events.length, lateError ? 0 : 1);
  }
});

test('editing after receipt distinguishes unsent changes without submitting again', async () => {
  for (const editAfterReceipt of ['name', 'email', 'phone', 'enquiryType', 'message']) {
    const result = await submit({ editAfterReceipt });
    assert.match(result.states[1].at(-1), /previous enquiry was received.*not been sent/i);
    assert.equal(result.states[0].at(-1), 'idle');
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 1);
    assert.equal(result.resets, 1);
    assert.equal(result.botResets, 1);
  }
});

test('editing after a connection failure preserves the check-first advice', async () => {
  const result = await submit({ networkError: true, editAfterReceipt: 'message' });
  assert.equal(result.states[0].at(-1), 'error');
  assert.match(result.states[1].at(-1), /contact the clinic before submitting again/i);
  assert.equal(result.requests.length, 1);
  assert.equal(result.events.length, 0);
});

for (const name of ['name', 'message']) {
  test('correcting a blank ' + name + ' removes just its local warning without submitting', async () => {
    const s = await submit({ initialFields: { [name]: ' ' } });
    const field = () => findInput(s.rerender(), name);
    const status = () => s.rerender().find(node => node?.props?.role === 'status').props;
    const edit = (key, value) => findInput(s.rerender(), key).onChange({ target: { name: key, value } });
    edit('email', 'changed@example.test');
    edit(name, '  ');
    assert.match(status().children, /Please enter/);
    const invalid = field();
    const errorId = status().id;
    edit(name, ' Updated ');
    assert.equal(status().children, '');
    assert.equal(invalid['aria-invalid'], true);
    assert.ok(errorId && invalid['aria-describedby'].split(' ').includes(errorId));
    assert.ok(!field()['aria-invalid']);
    assert.equal(field()['aria-describedby'], name === 'message' ? 'enquiry-message-test-hint' : undefined);
    assert.equal(s.requests.length + s.events.length + s.resets + s.botResets, 0);
  });
}

test('an uncertain receipt distinguishes unsent corrections from the original request', async () => {
  for (const options of [
    { responseOk: false, errorMessage: 'We could not confirm that your enquiry was sent. Please contact the clinic before submitting again.' },
    { networkError: true }, { invalidJson: true }
  ]) {
    for (const pendingEdit of [{ email: 'changed@invalid.test' }, { pageUrl: 'https://example.invalid/' }]) {
      const result = await submit({ ...options, pendingEdit });
      const notice = result.states[1].at(-1);
      assert.equal(result.requests.length, 1);
      assert.equal(JSON.parse(result.requests[0].options.body).email, 'example@invalid.test');
      assert.match(notice, /could not confirm.*before submitting again/);
      assert.equal(notice.includes('Changes you made while waiting were not sent.'), !!pendingEdit.email);
      assert.equal(result.events.length + result.resets, 0);
    }
  }
});

for (const errorMessage of [
  'The enquiry form is not configured yet. Please try again later.',
  'The security check is temporarily unavailable. Please contact the clinic directly.'
]) {
  test('only the exact unavailable response identifies an unsent attempt: ' + errorMessage, async () => {
    const failure = { responseOk: false, responseStatus: 503, errorMessage };
    const result = await submit(failure);
    assert.match(result.states[1].at(-1), /This attempt was not sent/);
    assert.match(result.states[1].at(-1), /contact the clinic/);
    assert.doesNotMatch(result.states[1].at(-1), /try again/i);
    assert.equal(result.resets, 0);
    assert.equal(result.requests.length, 1);
    assert.equal(result.events.length, 0);
    for (const change of [{ responseStatus: 502 }, { extraFields: { accepted: true } }, { errorMessage: errorMessage + ' ' }]) {
      const other = await submit({ ...failure, ...change });
      assert.match(other.states[1].at(-1), /before submitting again/);
    }
  });
}

for (const [label, options] of [
  ['unconfirmed', { networkError: true }],
  ['duplicate', { responseOk: false, responseStatus: 409, errorMessage: 'A matching enquiry was submitted recently. Please contact the clinic before sending it again.' }]
]) {
  test(label + ' advice survives a locally blocked edit and correction', async () => {
    const s = await submit(options);
    const status = () => s.rerender().find(node => node?.props?.role === 'status').props.children;
    for (const name of ['message', 'name']) {
      s.form.fields[name] = ' ';
      await s.resubmit();
      assert.match(status(), /Please enter/);
      assert.match(status(), /check.*earlier enquiry/i);
      s.form.fields[name] = 'Correction';
      findInput(s.rerender(), name).onChange({ target: { name, value: 'Correction' } });
      assert.doesNotMatch(status(), /Please enter/);
      assert.match(status(), /check.*earlier enquiry/i);
    }
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length + s.resets, 0);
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
    const s = await submit({ fetchResponse: next });
    await s.resubmit();
    const warning = s.states[1].at(-1);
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
    await s.resubmit();
    assert.match(s.states[1].at(-1), /has been received/);
    assert.doesNotMatch(s.states[1].at(-1), /earlier enquiry/);
    assert.equal(s.events.length, 1);
  });
}

for (const cleanupFailure of ['read', 'reset']) {
  test('a failed post-receipt ' + cleanupFailure + ' cannot reverse acceptance', async () => {
    for (const accepted of [true, false]) {
      const r = await submit({ cleanupFailure, accepted });
      assert.equal(r.states[0].at(-1), 'sent');
      assert.match(r.states[1].at(-1), /received.*not an appointment confirmation.*contact the clinic/i);
      assert.equal(r.requests.length, 1);
      assert.equal(r.events.length, accepted ? 1 : 0);
      assert.equal(r.resets, 0);
      assert.equal(r.botResets, 1);
    }
  });
}

test('a retained correction cannot be submitted as a second enquiry after acknowledgement', async () => {
  for (const options of [
    { pendingEdit: { email: 'corrected@invalid.test' } },
    { pendingEdit: { message: 'Later correction' }, editAfterReceipt: 'phone' },
    { cleanupFailure: 'read' }, { cleanupFailure: 'reset' }
  ]) {
    for (const accepted of [true, false]) {
      const r = await submit({ ...options, accepted });
      const view = r.rerender();
      const button = view.find(node => node?.type === 'button').props;
      assert.equal(button.disabled, true);
      assert.equal(button.children, 'Enquiry received');
      assert.equal(view.some(node => node?.type === 'mock-bot-check'), false);
      assert.match(r.states[1].at(-1), /contact the clinic/i);
      const receipt = r.states[1].at(-1);
      let blocked = false;
      await r.resubmit(() => { blocked = true; });
      assert.equal(blocked, true);
      assert.equal(r.requests.length, 1);
      assert.equal(r.events.length, accepted ? 1 : 0);
      assert.equal(r.states[1].at(-1), receipt);
      assert.equal(r.form.fields.email, options.pendingEdit?.email ?? 'example@invalid.test');
    }
  }
});

test('a cancelled reset leaves the received enquiry visible but cannot send it twice', async () => {
  const r = await submit({ cleanupFailure: 'cancelled' });
  assert.equal(r.resets, 1);
  assert.equal(r.form.fields.message, 'Mock only');
  let prevented = false;
  await r.resubmit(() => { prevented = true; });
  assert.equal(prevented, true);
  assert.equal(r.requests.length, 1);
  assert.equal(r.events.length, 1);
  assert.equal(r.botResets, 1);
  assert.equal(r.rerender().find(node => node?.type === 'button').props.disabled, true);
  assert.match(r.states[1].at(-1), /received.*contact the clinic/i);
});

test('ordinary clearance and an unsuccessful send both leave the next enquiry available', async () => {
  for (const options of [{}, { networkError: true }]) {
    const r = await submit(options);
    const view = r.rerender();
    assert.equal(view.find(node => node?.type === 'button').props.disabled, false);
    assert.ok(view.some(node => node?.type === 'mock-bot-check'));
    Object.assign(r.form.fields, { name: 'Second', email: 'second@invalid.test', message: 'A different enquiry' });
    await r.resubmit();
    assert.equal(r.requests.length, 2);
    assert.equal(JSON.parse(r.requests[1].options.body).message, 'A different enquiry');
  }
});

test('correcting a local field keeps the last wait advice until another response', async () => {
  for (const earlier of [false, true]) {
    const replies = [
      { ok: false, status: 429, json: async () => ({ error: 'Too many enquiries were submitted recently. Please wait 15 minutes or contact the clinic directly.' }) },
      { ok: true, status: 200, json: async () => ({ ok: true, accepted: true }) }
    ];
    if (earlier) replies.unshift({ ok: false, status: 502, json: async () => ({}) });
    const s = await submit({ fetchResponse: async () => replies.shift() });
    const send = s.resubmit;
    const read = () => s.states[1].at(-1);
    const inputs = s.form.fields;
    if (earlier) await send();
    assert.match(read(), /15 minutes/);
    for (const name of ['message', 'name']) {
      inputs[name] = ' ';
      await send();
      assert.match(read(), /Please enter/);
      assert.match(read(), /15 minutes/);
      inputs[name] = 'Corrected';
      findInput(s.rerender(), name).onChange({ target: { name, value: inputs[name] } });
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
    const s = await submit({ readFailure, fetchResponse: async () => replies.shift() });
    const send = s.resubmit;
    const read = () => s.states[1].at(-1);
    const fields = s.form.fields;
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
    assert.equal(s.resets, 0);
    assert.equal(s.rerender().find(node => node?.type === 'button').props.disabled, false);
    assert.equal(fields.message, 'Mock only');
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
    const s = await submit({ fetchResponse: async () => replies.shift() });
    const send = s.resubmit;
    const read = () => s.states[1].at(-1);
    const inputs = s.form.fields;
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

test('a retained receipt stays locked without indicating an ongoing send', async () => {
  for (const options of [
    { pendingEdit: { message: 'Changed' } },
    { pendingEdit: { phone: 'Updated' }, editAfterReceipt: 'name' },
    { cleanupFailure: 'cancelled' },
    {},
    { networkError: true },
  ]) {
    const s = await submit(options);
    assert.equal(s.sendingButton.disabled, true);
    assert.equal(s.sendingButton['aria-busy'], true);
    const settled = s.rerender().find(node => node?.type === 'button').props;
    assert.notEqual(settled['aria-busy'], true);
    assert.equal(settled.disabled, Boolean(options.pendingEdit || options.cleanupFailure));
    assert.equal(s.requests.length, 1);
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
    const s = await submit({ fetchResponse: async () => replies.shift() });
    const send = s.resubmit;
    const read = () => s.states[1].at(-1);
    const inputs = s.form.fields;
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

for (const overlappingSubmit of ['same render', 'fresh render']) {
  test('a second submit event during the first acknowledgement is ignored (' + overlappingSubmit + ')', async () => {
    const s = await submit({ overlappingSubmit, pendingEdit: { phone: 'Changed while waiting' } });
    assert.equal(s.prevented, true);
    assert.equal(s.secondPrevented, true);
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 1);
    assert.equal(s.botResets, 1);
    assert.equal(s.states[0].at(-1), 'sent');
    assert.match(s.states[1].at(-1), /Changes you made while sending were not sent/);
    assert.equal(s.form.fields.phone, 'Changed while waiting');
  });
  test('a blocked overlapping event does not prevent another explicit attempt after an unconfirmed reply (' + overlappingSubmit + ')', async () => {
    const s = await submit({ overlappingSubmit, networkError: true });
    assert.equal(s.requests.length, 1);
    assert.equal(s.events.length, 0);
    assert.equal(s.botResets, 1);
    assert.match(s.states[1].at(-1), /could not confirm/);
    await s.resubmit();
    assert.equal(s.requests.length, 2);
  });
}
