const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('public/enquiry-bot-check.js', 'utf8');

function setup({ available = true } = {}) {
  const listeners = {}, calls = [], scripts = [];
  const formListeners = {};
  const form = {
    addEventListener: (type, fn, capture) => { formListeners[type] = { fn, capture }; },
    removeEventListener: type => { delete formListeners[type]; }
  };
  const status = {}, widget = {};
  const node = { dataset: { sitekey: 'mock-public-key' }, closest: () => form,
    querySelector: selector => selector === '[data-bot-status]' ? status : widget };
  let token = '';
  let responseReadFailed = false;
  let resetFailed = false;
  let options;
  const turnstile = {
    render: (container, config) => { assert.equal(container, widget); options = config; calls.push('render'); return 'widget-1'; },
    getResponse: () => { if (responseReadFailed) throw new Error('mock widget response unavailable'); return token; },
    reset: id => {
      assert.equal(id, 'widget-1');
      calls.push('reset');
      if (resetFailed) throw new Error('mock widget reset unavailable');
      token = '';
    },
    remove: id => { assert.equal(id, 'widget-1'); calls.push('remove'); }
  };
  const window = available ? { turnstile } : {};
  const document = { readyState: 'complete', querySelectorAll: () => [node],
    addEventListener: (type, fn) => { listeners[type] = fn; },
    createElement: () => ({}), head: { appendChild: script => scripts.push(script) } };
  const timers = new Map();
  const context = vm.createContext({ window, document, Map, Promise, Error,
    setTimeout(fn, ms) { timers.set(fn, ms); return fn; },
    clearTimeout(fn) { timers.delete(fn); }
  });
  vm.runInContext(source, context);
  function submit() {
    let blocked = false, stopped = false;
    formListeners.submit.fn({ preventDefault: () => { blocked = true; }, stopImmediatePropagation: () => { stopped = true; } });
    return { blocked, stopped };
  }
  return { calls, scripts, status, listeners, node, formListeners, context, submit,
    waitForScript() {
      for (const [fn, ms] of timers) {
        if (ms === 15000) { timers.delete(fn); fn(); }
      }
    },
    finishLoading() { window.turnstile = turnstile; scripts[0].onload(); },
    setResponseReadFailure(value) { responseReadFailed = value; },
    setResetFailure(value) { resetFailed = value; },
    setProviderAvailable(value) {
      if (value) window.turnstile = turnstile;
      else delete window.turnstile;
    },
    complete() { token = 'mock-token'; options.callback(token); },
    expire() { token = ''; options['expired-callback'](); },
    error() { token = ''; options['error-callback'](); },
    get options() { return options; } };
}
const flush = () => new Promise(resolve => setImmediate(resolve));

test('both-site shared widget stops capture before fetch until completed and resets single-use tokens', async () => {
  const s = setup();
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.equal(s.formListeners.submit.capture, true);
  await flush();
  assert.equal(s.options.action, 'clinic_enquiry');
  assert.equal(s.options.sitekey, 'mock-public-key');
  s.complete();
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
  s.formListeners['enquiry-bot-reset'].fn();
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.deepEqual(s.calls, ['render', 'reset']);
  assert.doesNotMatch(JSON.stringify(s.scripts), /mock-token/);
});

test('expiry and widget errors block submission with accessible manual-contact guidance', async () => {
  const s = setup(); await flush();
  s.complete(); s.expire(); assert.equal(s.submit().blocked, true);
  s.complete(); s.error(); assert.equal(s.submit().blocked, true);
  assert.match(s.status.textContent, /contact the clinic/);
});

test('repeated script/mount signals never duplicate a widget; navigation cleanup removes listeners and iframe', async () => {
  const s = setup(); await flush();
  vm.runInContext(source, s.context);
  s.listeners['enquiry-bot-check:mount'](); await flush();
  assert.deepEqual(s.calls, ['render']);
  s.listeners['enquiry-bot-check:remove']({ detail: s.node });
  assert.deepEqual(s.calls, ['render', 'remove']);
  assert.equal(s.formListeners.submit, undefined);
  s.listeners['enquiry-bot-check:mount'](); await flush();
  assert.deepEqual(s.calls, ['render', 'remove', 'render']);
});

test('React strict-mode unmount/remount while script loads renders only the current record', async () => {
  const s = setup();
  s.listeners['enquiry-bot-check:remove']({ detail: s.node });
  s.listeners['enquiry-bot-check:mount']();
  await flush();
  assert.deepEqual(s.calls, ['render']);
});

test('script download failure never submits or claims receipt, and loads only the official script', async () => {
  const s = setup({ available: false });
  s.listeners['enquiry-bot-check:mount']();
  assert.equal(s.scripts.length, 1);
  assert.equal(s.scripts[0].src, 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
  s.scripts[0].onerror(); await flush();
  assert.match(s.status.textContent, /could not load.*contact the clinic/);
  assert.equal(s.submit().blocked, true);
  assert.equal(s.calls.length, 0);
});

for (const failure of ['script', 'widget']) {
  test(failure + ' failure keeps a clear contact route on blocked attempts', async () => {
    const s = setup({ available: failure === 'widget' });
    await flush();
    if (failure === 'script') s.scripts[0].onerror();
    else s.error();
    await flush();
    assert.match(s.status.textContent, /could not load.*contact the clinic/);
    assert.doesNotMatch(s.status.textContent, /was not sent/);
    for (let attempt = 0; attempt < 2; attempt++) {
      assert.deepEqual(s.submit(), { blocked: true, stopped: true });
      assert.match(s.status.textContent, /This attempt was not sent.*could not load.*contact the clinic/);
      assert.doesNotMatch(s.status.textContent, /reload|complete the security check/i);
    }
    if (failure === 'widget') {
      s.complete();
      assert.deepEqual(s.submit(), { blocked: false, stopped: false });
      s.expire();
      assert.deepEqual(s.submit(), { blocked: true, stopped: true });
      assert.doesNotMatch(s.status.textContent, /could not load/);
    }
  });
}

test('a completed check distinguishes recovery from a submission, without carrying the notice into later checks', async () => {
  const s = setup();
  await flush();
  s.complete();
  assert.equal(s.status.textContent, 'Security check complete.');
  for (const interrupt of [s.error, s.expire]) {
    interrupt();
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    s.complete();
    assert.match(s.status.textContent, /Security check complete.*blocked attempt was not sent/);
    assert.doesNotMatch(s.status.textContent, /send again|retry|received/i);
    assert.deepEqual(s.submit(), { blocked: false, stopped: false });
    // While the form awaits a receipt, the old attempt no longer describes this submission.
    assert.equal(s.status.textContent, 'Security check complete.');
    s.formListeners['enquiry-bot-reset'].fn();
    s.complete();
    assert.equal(s.status.textContent, 'Security check complete.');
  }
});

test('a blocked submit remains unsent when the script subsequently fails', async () => {
  const s = setup({ available: false });
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.match(s.status.textContent, /This attempt was not sent.*complete the security check/);
  s.scripts[0].onerror();
  await flush();
  assert.match(s.status.textContent, /This attempt was not sent.*could not load.*contact the clinic/);
  assert.equal(s.calls.length, 0);
});

test('delayed rendering, expiry and errors retain the blocked result only until a new submission', async () => {
  const s = setup();
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  await flush();
  assert.match(s.status.textContent, /This attempt was not sent.*complete the security check/);
  s.error();
  assert.match(s.status.textContent, /This attempt was not sent.*contact the clinic/);
  s.complete();
  s.expire();
  assert.match(s.status.textContent, /This attempt was not sent.*expired/);
  s.complete();
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
  s.expire();
  assert.doesNotMatch(s.status.textContent, /not sent/);
  s.error();
  assert.doesNotMatch(s.status.textContent, /not sent/);
  assert.deepEqual(s.calls, ['render']);
});

test('a late script can recover the existing form, but cannot send a blocked attempt', async () => {
  const s = setup({ available: false });
  assert.equal(s.submit().blocked, true);
  s.waitForScript();
  await flush();
  assert.match(s.status.textContent, /not sent.*contact the clinic/);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  s.finishLoading();
  await flush();
  assert.deepEqual(s.calls, ['render']);
  assert.match(s.status.textContent, /not sent.*complete the security check/);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  s.complete();
  assert.match(s.status.textContent, /blocked attempt was not sent/);
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
  assert.equal(s.scripts.length, 1);
});

test('a new form shares a slow download and only the mounted form recovers', async () => {
  const s = setup({ available: false });
  s.waitForScript();
  await flush();
  s.listeners['enquiry-bot-check:remove']({ detail: s.node });
  s.listeners['enquiry-bot-check:mount']();
  await flush();
  assert.match(s.status.textContent, /contact the clinic/);
  assert.equal(s.submit().blocked, true);
  s.finishLoading();
  await flush();
  assert.equal(s.scripts.length, 1);
  assert.deepEqual(s.calls, ['render']);
  assert.equal(s.submit().blocked, true);
});

test('a slow download that ultimately fails keeps the clinic option and stays blocked', async () => {
  const s = setup({ available: false });
  s.waitForScript();
  await flush();
  assert.equal(s.submit().blocked, true);
  assert.match(s.status.textContent, /not sent.*contact the clinic/);
  s.scripts[0].onerror();
  await flush();
  assert.match(s.status.textContent, /not sent.*could not load.*contact the clinic/);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.deepEqual(s.calls, []);
});

test('a retired check cannot replace the current form’s blocked submission notice', async () => {
  const s = setup();
  await flush();
  const retired = s.options;
  s.listeners['enquiry-bot-check:remove']({ detail: s.node });
  s.listeners['enquiry-bot-check:mount']();
  await flush();
  assert.notEqual(s.options, retired);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  const notice = s.status.textContent;
  assert.match(notice, /This attempt was not sent/);
  retired.callback();
  assert.equal(s.status.textContent, notice);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  s.complete();
  assert.match(s.status.textContent, /blocked attempt was not sent/);
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
});

test('a retired check cannot report expiry or failure for a new completed check', async () => {
  const s = setup();
  await flush();
  const retired = s.options;
  s.listeners['enquiry-bot-check:remove']({ detail: s.node });
  s.listeners['enquiry-bot-check:mount']();
  await flush();
  s.complete();
  const notice = s.status.textContent;
  assert.match(notice, /Security check complete/);
  retired['expired-callback']();
  assert.equal(s.status.textContent, notice);
  retired['unsupported-callback']?.();
  assert.equal(s.status.textContent, notice);
  retired['timeout-callback']?.();
  assert.equal(s.status.textContent, notice);
  retired['error-callback']();
  assert.equal(s.status.textContent, notice);
  s.expire();
  assert.match(s.status.textContent, /expired/);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.deepEqual(s.calls, ['render', 'remove', 'render']);
});

test('interactive timeout offers a fresh check or clinic contact without inventing a submission', async () => {
  const s = setup();
  await flush();
  s.options['timeout-callback']?.();
  assert.match(s.status.textContent, /timed out.*fresh check.*contact the clinic/i);
  assert.doesNotMatch(s.status.textContent, /sent|received/i);
  assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  assert.match(s.status.textContent, /This attempt was not sent.*timed out.*contact the clinic/);
  s.complete();
  assert.match(s.status.textContent, /blocked attempt was not sent/);
  assert.deepEqual(s.calls, ['render']);
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
});

test('timeout after a blocked attempt preserves its result and does not persist after recovery', async () => {
  const s = setup();
  await flush();
  s.submit();
  s.options['timeout-callback']?.();
  assert.match(s.status.textContent, /This attempt was not sent.*timed out/);
  s.complete();
  assert.deepEqual(s.submit(), { blocked: false, stopped: false });
  s.formListeners['enquiry-bot-reset'].fn();
  assert.doesNotMatch(s.status.textContent, /timed out|not sent/);
  assert.deepEqual(s.calls, ['render', 'reset']);
});

for (const attempted of [false, true]) {
  test(`unsupported browser offers clinic contact ${attempted ? 'after' : 'before'} a blocked attempt`, async () => {
    const s = setup();
    await flush();
    if (attempted) assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    s.options['unsupported-callback']?.();
    const reason = 'The security check does not work in this browser. Please contact the clinic using the links below.';
    const blocked = 'This attempt was not sent. ' + reason;
    assert.equal(s.status.textContent, attempted ? blocked : reason);
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    assert.equal(s.status.textContent, blocked);
    assert.deepEqual(s.calls, ['render']);
  });
}

test('clinic help stays available from script load until the check completes, including after reset', async () => {
  for (const delayed of [false, true]) {
    const s = setup({ available: !delayed });
    if (delayed) {
      s.waitForScript();
      assert.deepEqual(s.submit(), { blocked: true, stopped: true });
      s.finishLoading();
    }
    await flush();
    assert.deepEqual(s.calls, ['render']);
    assert.match(s.status.textContent, /complete the security check.*contact the clinic/i);
    assert.equal(s.status.textContent.includes('not sent'), delayed);
    s.complete();
    assert.doesNotMatch(s.status.textContent, /contact the clinic/);
    assert.deepEqual(s.submit(), { blocked: false, stopped: false });
    s.formListeners['enquiry-bot-reset'].fn();
    assert.match(s.status.textContent, /fresh security check.*contact the clinic/);
    s.expire();
    assert.match(s.status.textContent, /expired.*contact the clinic/);
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    assert.match(s.status.textContent, /not sent.*contact the clinic/);
    assert.deepEqual(s.calls, ['render', 'reset']);
  }
});

for (const completed of [false, true]) {
  test('a widget response-read exception blocks submission and keeps contact guidance (prior completed check: ' + completed + ')', async () => {
    const s = setup();
    await flush();
    if (completed) s.complete();
    s.setResponseReadFailure(true);
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    assert.match(s.status.textContent, /This attempt was not sent.*contact the clinic/);
    assert.doesNotMatch(s.status.textContent, /received|mock widget/);
    s.setResponseReadFailure(false);
    s.complete();
    assert.match(s.status.textContent, /blocked attempt was not sent/);
    assert.deepEqual(s.submit(), { blocked: false, stopped: false });
    assert.equal(s.status.textContent, 'Security check complete.');
    s.formListeners['enquiry-bot-reset'].fn();
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
  });
}

for (const unavailable of ['throw', 'missing']) {
  test('failed fresh-check reset blocks a stale token and preserves clinic guidance: ' + unavailable, async () => {
    const s = setup();
    await flush();
    s.complete();
    assert.deepEqual(s.submit(), { blocked: false, stopped: false });
    // The previous request has settled. A reset failure leaves the old token in the mock widget.
    if (unavailable === 'throw') s.setResetFailure(true);
    else s.setProviderAvailable(false);
    assert.doesNotThrow(() => s.formListeners['enquiry-bot-reset'].fn());
    const reason = 'A fresh security check could not be started. Please contact the clinic using the links below.';
    assert.equal(s.status.textContent, reason);
    assert.doesNotMatch(s.status.textContent, /sent|received/i);
    s.setProviderAvailable(true);
    s.setResetFailure(false);
    // Neither an old callback nor an apparently non-empty response may clear the failed reset.
    s.complete();
    assert.equal(s.status.textContent, reason);
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    assert.equal(s.status.textContent, 'This attempt was not sent. ' + reason);
    s.options['timeout-callback']();
    assert.equal(s.status.textContent, 'This attempt was not sent. ' + reason);
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    assert.deepEqual(s.calls, unavailable === 'throw' ? ['render', 'reset'] : ['render']);
    // Mounting a fresh widget via ordinary navigation is a separate check.
    s.expire();
    const retired = s.options;
    s.listeners['enquiry-bot-check:remove']({ detail: s.node });
    s.listeners['enquiry-bot-check:mount']();
    await flush();
    retired.callback();
    assert.deepEqual(s.submit(), { blocked: true, stopped: true });
    s.complete();
    assert.deepEqual(s.submit(), { blocked: false, stopped: false });
  });
}
