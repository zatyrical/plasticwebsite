const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const valid = { name: 'Synthetic test', email: 'example@invalid.test', message: 'Mock only', enquiryType: 'Website enquiry' };

function acceptedEmail() {
  return Response.json({ id: 'mock-id' });
}

test('multiline messages at the textarea limit retain their ending across JSON and native encodings', async () => {
  const message = 'First\n' + 'x'.repeat(1990) + '\nEND';
  assert.equal(message.length, 2000);
  for (const [payloadMessage, format] of [
    [message, {}],
    [message.replaceAll('\n', '\r\n'), { native: true }],
    [message, { multipart: true }]
  ]) {
    const api = handler({ fetch: async () => acceptedEmail() });
    const response = await api.post({ ...valid, message: payloadMessage }, format);
    assert.equal(response.status, 200);
    assert.equal(api.calls.length, 1);
    assert.ok(JSON.parse(api.calls[0][1].body).html.includes(`<p>${message.replaceAll('\n', '<br />')}</p>`));
  }
});

test('clinic email distinguishes the reported form site from the submitted page', async () => {
  for (const [origin, pageUrl, site] of [
    ['https://lymphedasia.com', 'https://lymphedasia.com/contact/', 'lymphedasia.com'],
    ['https://www.drjeremysun.com', '', 'www.drjeremysun.com'],
    ['https://www.lymphedasia.com', 'https://drjeremysun.com/', 'www.lymphedasia.com'],
    ['', 'https://lymphedasia.com/contact/', 'Not provided']
  ]) {
    for (const native of [false, true]) {
      const api = handler({ fetch: async () => acceptedEmail() });
      const result = await api.post({ ...valid, pageUrl }, { native, headers: { origin } });
      assert.equal(result.status, 200);
      assert.equal(api.calls.length, 1);
      const { html } = JSON.parse(api.calls[0][1].body);
      assert.ok(html.includes(`<strong>Form site (reported):</strong> ${site}</p>`));
      assert.ok(html.includes(`<strong>Page (reported):</strong> ${pageUrl || 'Not provided'}</p>`));
      assert.doesNotMatch(html, /Source: drjeremysun\.com enquiry form/);
    }
  }
});

test('clinic notification retains only a recognised reported page origin and path', async () => {
  const cases = [
    ['https://www.drjeremysun.com/breast-augmentation-singapore?synthetic=removed#removed', 'https://www.drjeremysun.com/breast-augmentation-singapore'],
    ['https://lymphedasia.com/contact/?synthetic=' + 'x'.repeat(500), 'https://lymphedasia.com/contact/'],
    ['https://www.lymphedasia.com/', 'https://www.lymphedasia.com/'],
    ['https://drjeremysun.com/', 'https://drjeremysun.com/'],
    ['https://other.invalid/contact/?synthetic=removed', 'Not provided'],
    ['https://www.drjeremysun.com.other.invalid/contact', 'Not provided'],
    ['https://other.invalid@www.drjeremysun.com/contact', 'Not provided'],
    ['http://www.drjeremysun.com/contact', 'Not provided'],
    ['https://www.drjeremysun.com:1234/contact', 'Not provided'],
    ['not a URL', 'Not provided'],
    ['https://www.drjeremysun.com/' + 'x'.repeat(300), 'Not provided']
  ];
  for (const [pageUrl, expected] of cases) {
    for (const format of [{}, { native: true }, { multipart: true }]) {
      const api = handler({ fetch: async () => acceptedEmail() });
      const result = await api.post({ ...valid, pageUrl }, format);
      assert.equal(result.status, 200);
      assert.equal(result.body.accepted, true);
      assert.equal(api.calls.length, 1);
      const { html, reply_to } = JSON.parse(api.calls[0][1].body);
      assert.equal(reply_to, valid.email);
      assert.ok(html.includes(`<strong>Page (reported):</strong> ${expected}</p>`));
      assert.ok(html.includes('<strong>Form site (reported):</strong> www.drjeremysun.com</p>'));
      assert.ok(html.includes('<p>Mock only</p>'));
      assert.doesNotMatch(html, /synthetic=|#removed/);
    }
  }
});

function handler({ fetch, env = { RESEND_API_KEY: 'mock-only', CONTACT_TO_EMAIL: 'clinic@invalid.test' }, signalFactory = (delay) => AbortSignal.timeout(delay), now = () => Date.now() } = {}) {
  const calls = [];
  const logs = [];
  const deadlines = [];
  const output = ts.transpileModule(fs.readFileSync('app/api/contact/route.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const exports = {};
  vm.runInNewContext(output, {
    exports, URL, Date: class extends Date { static now() { return now(); } }, Response, TextDecoder,
    process: { env },
    console: { error: (...args) => logs.push(args) },
    AbortSignal: { timeout: (delay) => { deadlines.push(delay); return signalFactory(delay); } },
    fetch: async (...args) => { calls.push(args); return fetch(...args); },
    require: (name) => {
      if (name === 'node:crypto') return require(name);
      assert.equal(name, 'next/server');
      return { NextResponse: {
        json: (body, init) => ({ body, status: init.status || 200, headers: init.headers }),
        redirect: (location, init) => ({ location, status: init.status })
      } };
    }
  });
  async function post(payload = valid, { native = false, malformed = false, headers = {}, multipart = false, rawBody } = {}) {
    let body = rawBody ?? (malformed ? '{' : native ? new URLSearchParams(payload) : JSON.stringify(payload));
    const requestHeaders = new Headers({ origin: 'https://www.drjeremysun.com', ...headers });
    if (multipart) {
      body = new FormData();
      for (const [key, value] of Object.entries(payload)) body.set(key, value);
    } else {
      requestHeaders.set('content-type', native ? 'application/x-www-form-urlencoded' : 'application/json');
    }
    return exports.POST(new Request('https://www.drjeremysun.com/api/contact', { method: 'POST', headers: requestHeaders, body }));
  }
  return { post, calls, logs, deadlines };
}

test('actual API accepts a successful provider response once with a 15-second abort signal', async () => {
  const api = handler({ fetch: async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(options.signal.aborted, false);
    assert.equal(JSON.parse(options.body).reply_to, valid.email);
    return acceptedEmail();
  } });
  const response = await api.post();
  assert.equal(response.status, 200);
  assert.equal(response.body.accepted, true);
  assert.deepEqual(api.deadlines, [15000]);
  assert.equal(api.calls.length, 1);
});

test('incomplete or contradictory provider success never confirms an enquiry on either site', async () => {
  const receipts = [
    () => new Response(null, { status: 204 }),
    () => new Response('<html>mock private content</html>'),
    () => Response.json(null),
    () => Response.json({}),
    () => Response.json({ id: '  ' }),
    () => Response.json({ id: 1 }),
    () => Response.json({ id: 'mock-id', error: 'mock private detail' })
  ];
  for (const origin of ['https://www.drjeremysun.com', 'https://lymphedasia.com']) {
    const suffix = origin.includes('lymphedasia') ? '/' : '';
    const payload = {
      ...valid,
      redirectSuccess: origin + '/enquiry-response/received' + suffix,
      redirectError: origin + '/enquiry-response/unconfirmed' + suffix
    };
    for (const receipt of receipts) {
      for (const native of [false, true]) {
        const api = handler({ fetch: async () => receipt() });
        const response = await api.post(payload, { native, headers: { origin } });
        if (native) {
          assert.equal(response.status, 303);
          assert.equal(response.location, payload.redirectError);
        } else {
          assert.equal(response.status, 502);
          assert.equal(response.body.accepted, undefined);
          assert.match(response.body.error, /could not confirm.*contact the clinic before submitting again/i);
        }
        assert.equal(api.calls.length, 1);
        assert.doesNotMatch(JSON.stringify([api.logs, response]), /mock private|mock-id/);
      }
    }
  }
});

test('an aborted provider body after successful headers keeps the original deadline and no retry', async () => {
  const controller = new AbortController();
  const api = handler({ signalFactory: () => controller.signal, fetch: async (url, { signal }) => ({
    ok: true,
    json: async () => {
      assert.equal(signal, controller.signal);
      controller.abort(new Error('mock private timeout'));
      signal.throwIfAborted();
    }
  }) });
  const result = await api.post();
  assert.equal(controller.signal.aborted, true);
  assert.deepEqual(api.deadlines, [15000]);
  assert.equal(result.status, 502);
  assert.equal(result.body.accepted, undefined);
  assert.doesNotMatch(JSON.stringify(api.logs), /mock private/);
  assert.equal(api.calls.length, 1);
});

test('provider deadline abort returns an uncertain receipt, never accepted, with no retry', async () => {
  const controller = new AbortController();
  const api = handler({ signalFactory: () => controller.signal, fetch: async (url, { signal }) => {
    assert.equal(signal, controller.signal);
    return new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
      queueMicrotask(() => controller.abort(new Error('mock timeout')));
    });
  } });
  const response = await api.post();
  assert.equal(response.status, 502);
  assert.match(response.body.error, /could not confirm.*contact the clinic before submitting again/i);
  assert.equal(response.body.accepted, undefined);
  assert.deepEqual(api.deadlines, [15000]);
  assert.equal(api.calls.length, 1);
});

test('network exception cannot assert non-delivery or encourage blind resubmission', async () => {
  const api = handler({ fetch: async () => { throw new Error('mock private provider detail'); } });
  const response = await api.post();
  assert.equal(response.status, 502);
  assert.match(response.body.error, /could not confirm/);
  assert.doesNotMatch(response.body.error, /Please try again/);
  assert.equal(response.body.accepted, undefined);
  assert.equal(api.calls.length, 1);
  assert.doesNotMatch(JSON.stringify(api.logs), /private provider detail/);
});

test('HTTP rejection returns promptly without consuming or logging provider error content', async () => {
  let bodyReads = 0;
  const api = handler({ fetch: async () => ({ ok: false, status: 503, text: async () => { bodyReads++; throw new Error('mock private provider body'); } }) });
  const response = await api.post();
  assert.equal(response.status, 502);
  assert.match(response.body.error, /could not confirm/);
  assert.equal(response.body.accepted, undefined);
  assert.equal(bodyReads, 0);
  assert.deepEqual(api.logs, [['Resend email failed', 503]]);
  assert.equal(api.calls.length, 1);
});

test('invalid, malformed, unconfigured and honeypot requests never contact provider', async () => {
  const api = handler({ fetch: async () => { throw new Error('must not call'); } });
  assert.equal((await api.post({ ...valid, email: 'invalid' })).status, 400);
  assert.equal((await api.post({ ...valid, message: '' })).status, 400);
  assert.equal((await api.post(valid, { malformed: true })).status, 400);
  assert.equal((await api.post({ ...valid, website: 'bot' })).body.accepted, false);
  const missing = handler({ env: {}, fetch: async () => { throw new Error('must not call'); } });
  assert.equal((await missing.post()).status, 503);
  assert.equal(api.calls.length + missing.calls.length, 0);
  assert.deepEqual(api.deadlines, []);
});

test('native-form success and error retain allowlisted 303 redirects', async () => {
  const payload = { ...valid, redirectSuccess: 'https://lymphedasia.com/contact-us/?sent=1', redirectError: 'https://lymphedasia.com/contact-us/?sent=0' };
  const success = handler({ fetch: async () => acceptedEmail() });
  const failure = handler({ fetch: async () => { throw new Error('mock network error'); } });
  assert.equal((await success.post(payload, { native: true })).location, payload.redirectSuccess);
  const response = await failure.post(payload, { native: true });
  assert.equal(response.location, payload.redirectError);
  assert.equal(response.status, 303);
  const unsafe = await failure.post({ ...payload, message: 'Separate mock network failure', redirectError: 'https://invalid.test/' }, { native: true });
  assert.equal(unsafe.status, 502);
  assert.match(unsafe.body.error, /could not confirm/);
});

test('Dr Sun native POST redirects contain only a fixed outcome, never enquiry fields', async () => {
  const payload = { ...valid, redirectSuccess: 'https://www.drjeremysun.com/enquiry-response/received', redirectError: 'https://www.drjeremysun.com/enquiry-response/unconfirmed' };
  for (const accepted of [true, false]) {
    const api = handler({ fetch: async () => accepted ? acceptedEmail() : new Response(null, { status: 503 }) });
    const response = await api.post(payload, { native: true });
    assert.equal(response.status, 303);
    assert.equal(response.location, accepted ? payload.redirectSuccess : payload.redirectError);
    assert.equal(new URL(response.location).search, '');
    assert.equal(api.calls.length, 1);
    assert.doesNotMatch(response.location, /Synthetic|invalid\.test|Mock/);
    const json = await api.post({ ...payload, message: 'Another mock enquiry' });
    assert.equal(json.status, accepted ? 200 : 502);
    assert.equal(json.location, undefined);
    assert.equal(json.body.accepted, accepted ? true : undefined);
  }
});

test('all four reported link patterns stop before the email provider for JSON and native forms', async () => {
  const api = handler({ fetch: async () => { throw new Error('must not send'); } });
  const messages = [
    'Here is information https://volgograd.ru/column/example-news/',
    'Here is information https://volgograd.ru/column/example-fashion/',
    'Here is information https://nanmed.ru/read/example-casino/',
    'Here is information https://nashipesni.ru/pub/example-promokody/'
  ];
  for (const message of messages) {
    for (const native of [false, true]) {
      const response = await api.post({ ...valid, message }, { native });
      assert.equal(response.status, 422);
      assert.equal(response.body.accepted, undefined);
    }
  }
  assert.equal(api.calls.length, 0);
  assert.equal(api.logs.length, 0);
});

test('spam hosts include subdomains, uppercase and Unicode-normalised URLs without visiting any link', async () => {
  const api = handler({ fetch: async () => { throw new Error('must not send'); } });
  for (const message of ['HTTPS://SUB.NANMED.RU./read/article', 'www.volgograd.ru/article', 'ｈｔｔｐｓ：／／nanmed.ru/read/article', 'https://other.invalid.test/promokody-aviator/', 'https://other.invalid.test/%63asino/welcome']) {
    assert.equal((await api.post({ ...valid, message })).status, 422);
  }
  assert.equal(api.calls.length, 0);
});

test('patient languages, overseas contacts and ordinary medical/referral links remain accepted', async () => {
  const messages = [
    '我想预约淋巴水肿评估。',
    'Я хотел бы записаться на консультацию по лимфедеме.',
    'Please review this referral https://www.sgh.com.sg/patient-care/',
    'Can I discuss imaging? https://medical.ru/clinical-study/',
    'I am recovering from lymph node surgery and my skin is dry.',
    'Reference https://nanmed.ru.example.org/medical-report/',
    'Can I choose one of these? https://clinic.invalid.test/appointments/available-slots/',
    'Professional history https://medical.invalid.test/aviator-medical/',
    'Research reference https://journal.invalid.test/cashman-review/'
  ];
  for (const message of messages) {
    const api = handler({ fetch: async () => acceptedEmail() });
    const result = await api.post({ ...valid, message, phone: '+81 90 1234 5678' }, { headers: { origin: 'https://lymphedasia.com' } });
    assert.equal(result.body.accepted, true);
    assert.equal(api.calls.length, 1);
    assert.equal(result.headers['Access-Control-Allow-Origin'], 'https://lymphedasia.com');
  }
});

test('concurrent duplicate enquiries are reserved before provider wait, including across JSON/native submissions', async () => {
  let release;
  const api = handler({ fetch: () => new Promise(resolve => { release = resolve; }) });
  const first = api.post();
  while (!release) await new Promise(resolve => setImmediate(resolve));
  const second = await api.post({ ...valid, message: '  Mock   only  ' }, { native: true });
  assert.equal(second.status, 409);
  assert.equal(second.body.accepted, undefined);
  assert.equal(api.calls.length, 1);
  release(acceptedEmail());
  assert.equal((await first).body.accepted, true);
});

test('a native wait on the Dr Sun form gives a fixed notice, separate from duplicates and uncertain delivery', async () => {
  const api = handler({ fetch: async () => acceptedEmail() });
  const form = {
    ...valid,
    redirectSuccess: 'https://www.drjeremysun.com/enquiry-response/received',
    redirectError: 'https://www.drjeremysun.com/enquiry-response/unconfirmed'
  };
  for (let i = 0; i < 3; i++) {
    const receipt = await api.post({ ...form, message: 'Question ' + i }, { native: true });
    assert.equal(receipt.location, form.redirectSuccess);
  }
  const duplicate = await api.post({ ...form, message: 'Question 0' }, { native: true });
  assert.equal(duplicate.location, form.redirectError);
  const wait = await api.post(form, { native: true });
  assert.equal(wait.status, 303);
  assert.equal(wait.location, 'https://www.drjeremysun.com/enquiry-response/wait');
  for (const redirectError of ['https://lymphedasia.com/contact/?form-error=1', 'https://lymphedasia.com/?form-error=1#enquiry']) {
    const wp = await api.post({ ...form, redirectError }, { native: true, headers: { origin: 'https://lymphedasia.com' } });
    assert.equal(wp.location, redirectError);
  }
  const enhanced = await api.post(form);
  assert.equal(enhanced.status, 429);
  assert.equal(enhanced.headers['Retry-After'], '900');
  assert.equal(api.calls.length, 3);
});

test('email repetition limit returns 429 and expires after 15 minutes; other patients remain independent', async () => {
  let now = 1000;
  const api = handler({ now: () => now, fetch: async () => acceptedEmail() });
  for (let i = 0; i < 3; i++) assert.equal((await api.post({ ...valid, message: 'Question ' + i })).body.accepted, true);
  const limited = await api.post({ ...valid, message: 'Another question' });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers['Retry-After'], '900');
  assert.equal(limited.body.accepted, undefined);
  assert.equal((await api.post({ ...valid, email: 'other@invalid.test' })).body.accepted, true);
  now += 15 * 60 * 1000;
  assert.equal((await api.post()).body.accepted, true);
  assert.equal(api.calls.length, 5);
});

test('trusted Vercel IP limits distinct senders and ignores spoofable general forwarded headers', async () => {
  const api = handler({ env: { RESEND_API_KEY: 'mock-only', CONTACT_TO_EMAIL: 'clinic@invalid.test', VERCEL: '1' }, fetch: async () => acceptedEmail() });
  for (let i = 0; i < 20; i++) {
    assert.equal((await api.post({ ...valid, email: 'patient' + i + '@invalid.test' }, { headers: { 'x-vercel-forwarded-for': '192.0.2.1', 'x-forwarded-for': '198.51.100.' + i } })).body.accepted, true);
  }
  assert.equal((await api.post({ ...valid, email: 'next@invalid.test' }, { headers: { 'x-vercel-forwarded-for': '192.0.2.1' } })).status, 429);
  assert.equal((await api.post({ ...valid, email: 'next@invalid.test' }, { headers: { 'x-vercel-forwarded-for': '192.0.2.2' } })).body.accepted, true);
  assert.equal(api.calls.length, 21);
});

test('wrong origins, non-string fields, JSON scalars and oversized bodies cannot send mail', async () => {
  const api = handler({ fetch: async () => { throw new Error('must not send'); } });
  assert.equal((await api.post(valid, { headers: { origin: 'https://unrelated.invalid.test' } })).status, 403);
  for (const payload of [null, [], 'string', 42, { ...valid, name: {} }, { ...valid, email: ['a@invalid.test'] }]) {
    assert.equal((await api.post(payload)).status, 400);
  }
  assert.equal((await api.post(valid, { rawBody: 'x'.repeat(65537) })).status, 413);
  assert.equal((await api.post(valid, { headers: { 'content-length': '65537' } })).status, 413);
  assert.equal(api.calls.length, 0);
});

test('multipart and no-JavaScript native forms retain normal success/error routes', async () => {
  const api = handler({ fetch: async () => acceptedEmail() });
  const response = await api.post(valid, { multipart: true });
  assert.equal(response.body.accepted, true);
  const native = { ...valid, message: 'https://nanmed.ru/read/advert/', redirectError: 'https://lymphedasia.com/contact-us/?sent=0' };
  const blocked = await api.post(native, { native: true });
  assert.equal(blocked.status, 303);
  assert.equal(blocked.location, native.redirectError);
  assert.equal(api.calls.length, 1);
});

const botEnv = { RESEND_API_KEY: 'mock-only', CONTACT_TO_EMAIL: 'clinic@invalid.test', CONTACT_BOT_CHECK: 'turnstile', TURNSTILE_SECRET_KEY: 'mock-secret' };
const challenged = { ...valid, 'cf-turnstile-response': 'mock-single-use-token' };
const passed = { success: true, hostname: 'www.drjeremysun.com', action: 'clinic_enquiry' };

test('enforced challenge rejects missing/oversized tokens before any external call', async () => {
  const api = handler({ env: botEnv, fetch: async () => { throw Error('must not call'); } });
  for (const token of [undefined, '', ' ', 'x'.repeat(2049)]) {
    const payload = { ...valid };
    if (token !== undefined) payload['cf-turnstile-response'] = token;
    assert.equal((await api.post(payload)).status, 422);
  }
  assert.equal(api.calls.length, 0);
});

test('verification gates email for both sites and JSON/native/multipart including absent Origin', async () => {
  for (const hostname of ['www.drjeremysun.com', 'drjeremysun.com', 'lymphedasia.com', 'www.lymphedasia.com']) {
    for (const format of [{}, { native: true }, { multipart: true }, { headers: { origin: '' } }]) {
      const api = handler({ env: botEnv, fetch: async (url, options) => {
        if (url.includes('siteverify')) {
          assert.deepEqual(JSON.parse(options.body), { secret: 'mock-secret', response: challenged['cf-turnstile-response'] });
          assert.ok(options.signal instanceof AbortSignal);
          return { ok: true, json: async () => ({ ...passed, hostname }) };
        }
        assert.equal(url, 'https://api.resend.com/emails');
        return acceptedEmail();
      } });
      assert.equal((await api.post(challenged, { ...format, headers: { origin: 'https://' + hostname, ...format.headers } })).body.accepted, true);
      assert.deepEqual(api.deadlines, [8000, 15000]);
      assert.equal(api.calls.length, 2);
    }
  }
});

test('forged, replayed, expired, wrong hostname/action or malformed verification cannot send mail', async () => {
  for (const result of [null, {}, { ...passed, success: 'true' }, { ...passed, success: false, 'error-codes': ['timeout-or-duplicate'] }, { ...passed, hostname: 'evil.invalid.test' }, { ...passed, hostname: 'lymphedasia.com' }, { ...passed, action: 'other' }]) {
    const api = handler({ env: botEnv, fetch: async () => ({ ok: true, json: async () => result }) });
    assert.equal((await api.post(challenged)).status, 422);
    assert.equal(api.calls.length, 1);
  }
});

test('verification outage, malformed JSON, timeout or missing configuration fails closed without retry or private logs', async () => {
  for (const fetch of [async () => ({ ok: false }), async () => { throw Error('mock-secret'); }, async () => ({ ok: true, json: async () => { throw Error('invalid JSON'); } })]) {
    const api = handler({ env: botEnv, fetch });
    const response = await api.post(challenged);
    assert.equal(response.status, 503);
    assert.match(response.body.error, /No enquiry was sent/);
    assert.equal(api.calls.length, 1);
    assert.equal(api.logs.length, 0);
  }
  for (const env of [{ ...botEnv, TURNSTILE_SECRET_KEY: '' }, { ...botEnv, CONTACT_BOT_CHECK: 'typo' }]) {
    const api = handler({ env, fetch: async () => { throw Error('must not call'); } });
    assert.equal((await api.post(challenged)).status, 503);
    assert.equal(api.calls.length, 0);
  }
});

test('native challenge failure preserves the fixed error redirect and never reaches email', async () => {
  const api = handler({ env: botEnv, fetch: async () => { throw Error('must not call'); } });
  const result = await api.post({ ...valid, redirectError: 'https://lymphedasia.com/enquiry-response/unconfirmed/' }, { native: true });
  assert.equal(result.status, 303);
  assert.equal(result.location, 'https://lymphedasia.com/enquiry-response/unconfirmed/');
  assert.equal(api.calls.length, 0);
});

test('Siteverify rejects reuse before a different enquiry can reach email', async () => {
  let checked = false, emails = 0;
  const api = handler({ env: botEnv, fetch: async (url) => {
    if (url.includes('siteverify')) {
      const success = !checked; checked = true;
      return { ok: true, json: async () => ({ ...passed, success }) };
    }
    emails++; return acceptedEmail();
  } });
  assert.equal((await api.post(challenged)).body.accepted, true);
  assert.equal((await api.post({ ...challenged, message: 'Different mock enquiry' })).status, 422);
  assert.equal(emails, 1);
});

test('Siteverify deadline abort stops before provider and never retries', async () => {
  const controller = new AbortController();
  const api = handler({ env: botEnv, signalFactory: () => controller.signal,
    fetch: async (url, { signal }) => {
      assert.match(url, /siteverify$/);
      return new Promise((resolve, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), { once: true });
        queueMicrotask(() => controller.abort(Error('mock timeout')));
      });
    }
  });
  assert.equal((await api.post(challenged)).status, 503);
  assert.deepEqual(api.deadlines, [8000]);
  assert.equal(api.calls.length, 1);
});

test('native Dr Sun security check failures distinguish an unsent attempt from uncertain delivery', async () => {
  const redirectError = 'https://www.drjeremysun.com/enquiry-response/unconfirmed';
  for (const format of [{ native: true }, { multipart: true }]) {
    for (const [payload, env, expectedChecks] of [
      [valid, botEnv, 0],
      [challenged, { ...botEnv, TURNSTILE_SECRET_KEY: '' }, 0],
      [challenged, { ...botEnv, CONTACT_BOT_CHECK: 'typo' }, 0],
      [challenged, botEnv, 1]
    ]) {
      const api = handler({ env, fetch: async () => Response.json({ success: false }) });
      const response = await api.post({ ...payload, redirectError }, format);
      assert.equal(response.status, 303);
      assert.equal(response.location, 'https://www.drjeremysun.com/enquiry-response/check');
      assert.equal(api.calls.length, expectedChecks);
      for (const [url] of api.calls) assert.match(url, /siteverify$/);
    }
    const unavailable = handler({ env: botEnv, fetch: async () => { throw Error('mock timeout'); } });
    const failed = await unavailable.post({ ...challenged, redirectError }, format);
    assert.equal(failed.location, 'https://www.drjeremysun.com/enquiry-response/check');
    assert.equal(unavailable.calls.length, 1);
    assert.match(unavailable.calls[0][0], /siteverify$/);

    const uncertain = handler({ env: botEnv, fetch: async url =>
      url.endsWith('siteverify') ? Response.json(passed) : new Response(null, { status: 204 }) });
    const pending = await uncertain.post({ ...challenged, redirectError }, format);
    assert.equal(pending.location, redirectError);
    assert.equal(uncertain.calls.length, 2);
    const wp = 'https://lymphedasia.com/contact/?form-error=1';
    assert.equal((await uncertain.post({ ...valid, redirectError: wp }, format)).location, wp);
    assert.equal(uncertain.calls.length, 2);
  }
});

test('native Dr Sun form distinguishes correctable contact details from uncertain delivery', async () => {
  const api = handler();
  const redirectError = 'https://www.drjeremysun.com/enquiry-response/unconfirmed';
  const wpReturn = 'https://lymphedasia.com/enquiry-response/unconfirmed/';
  for (const fields of [{ name: '   ' }, { message: ' \r\n ' }, { email: 'name@clinic' }]) {
    const payload = { ...valid, ...fields, redirectError };
    for (const format of [{ native: true }, { multipart: true }]) {
      const response = await api.post(payload, format);
      assert.equal(response.status, 303);
      assert.equal(response.location, 'https://www.drjeremysun.com/enquiry-response/details');
      const wp = await api.post({ ...payload, redirectError: wpReturn }, { ...format, headers: { origin: 'https://lymphedasia.com' } });
      assert.equal(wp.location, wpReturn);
    }
    const json = await api.post(payload);
    assert.equal(json.status, 400);
    assert.equal(json.body.error, fields.email ? 'Please provide a valid email address.' : 'Please provide your name, email and enquiry message.');
  }
  assert.equal(api.calls.length, 0);
});

test('unconfigured native Dr Sun enquiries distinguish an unsent attempt from uncertain delivery', async () => {
  const redirectError = 'https://www.drjeremysun.com/enquiry-response/unconfirmed';
  const redirect = 'https://www.drjeremysun.com/enquiry-response/unavailable';
  const failure = 'The enquiry form is not configured yet. Please try again later.';
  for (const env of [{ RESEND_API_KEY: 'mock-only' }, { CONTACT_TO_EMAIL: 'clinic@invalid.test' }, {}]) {
    const api = handler({ env, fetch: async () => { throw Error('must not call'); } });
    for (const format of [{ native: true }, { multipart: true }]) {
      const response = await api.post({ ...valid, redirectError }, format);
      assert.equal(response.status, 303);
      assert.equal(response.location, redirect);
      for (const wpReturn of ['https://lymphedasia.com/contact/?form-error=1', 'https://lymphedasia.com/?form-error=1#enquiry']) {
        const wp = await api.post({ ...valid, redirectError: wpReturn }, { ...format, headers: { origin: 'https://lymphedasia.com' } });
        assert.equal(wp.status, 303);
        assert.equal(wp.location, wpReturn);
      }
    }
    const json = await api.post({ ...valid, redirectError });
    assert.equal(json.status, 503);
    assert.equal(json.body.error, failure);
    assert.equal(json.body.accepted, undefined);
    assert.equal(api.calls.length, 0);
    assert.equal(api.logs.length, 0);
  }
  const uncertain = handler({ fetch: async () => { throw Error('mock provider timeout'); } });
  const result = await uncertain.post({ ...valid, redirectError }, { native: true });
  assert.equal(result.status, 303);
  assert.equal(result.location, redirectError);
  assert.equal(uncertain.calls.length, 1);
});

test('native Dr Sun blocked-link rejection uses the correction receipt without changing WP or JSON responses', async () => {
  const api = handler({ fetch: async () => { throw new Error('must not send'); } });
  const redirectError = 'https://www.drjeremysun.com/enquiry-response/unconfirmed';
  const message = 'Mock link https://other.invalid.test/example-casino/';
  const payload = { ...valid, message, redirectError };
  for (const format of [{ native: true }, { multipart: true }]) {
    const response = await api.post(payload, format);
    assert.equal(response.status, 303);
    assert.equal(response.location, 'https://www.drjeremysun.com/enquiry-response/details');
    for (const wpReturn of ['https://lymphedasia.com/contact/?form-error=1', 'https://lymphedasia.com/?form-error=1#enquiry']) {
      const wp = await api.post({ ...payload, redirectError: wpReturn }, { ...format, headers: { origin: 'https://lymphedasia.com' } });
      assert.equal(wp.status, 303);
      assert.equal(wp.location, wpReturn);
    }
  }
  const json = await api.post(payload);
  assert.equal(json.status, 422);
  assert.equal(json.body.error, 'This message contains a promotional link that cannot be submitted. Please remove it or contact the clinic using the contact details below.');
  assert.equal(json.body.accepted, undefined);
  assert.equal(api.calls.length, 0);
  assert.equal(api.logs.length, 0);
});
