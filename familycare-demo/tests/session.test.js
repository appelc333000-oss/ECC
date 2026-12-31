const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createSession,
  transitionSession,
} = require('../src/session');

test('a session cannot be approved before a request exists', () => {
  assert.throws(
    () => transitionSession(createSession(), { type: 'approve' }),
    /Cannot approve access while session is idle/,
  );
});

test('a permitted request becomes active only after explicit approval', () => {
  const requested = transitionSession(createSession(), {
    type: 'request',
    requestedBy: 'Alex',
    capabilities: ['screen-share-preview'],
  });

  assert.equal(requested.phase, 'requested');
  assert.equal(
    transitionSession(requested, { type: 'approve' }).phase,
    'active',
  );
});

test('requests for capabilities outside the allowlist are rejected', () => {
  assert.throws(
    () => transitionSession(createSession(), {
      type: 'request',
      requestedBy: 'Alex',
      capabilities: ['device-control'],
    }),
    /Unsupported capability/,
  );
});

test('declining a request clears it without starting a session', () => {
  const requested = transitionSession(createSession(), {
    type: 'request',
    requestedBy: 'Alex',
    capabilities: ['guidance'],
  });

  const declined = transitionSession(requested, { type: 'decline' });
  assert.equal(declined.phase, 'idle');
  assert.deepEqual(declined.capabilities, []);
});

test('ending an active session immediately returns to idle', () => {
  const active = transitionSession(
    transitionSession(createSession(), {
      type: 'request',
      requestedBy: 'Alex',
      capabilities: ['guidance'],
    }),
    { type: 'approve' },
  );

  assert.equal(transitionSession(active, { type: 'end' }).phase, 'idle');
});
