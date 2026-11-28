/*
 * Run with: node --test tests/
 * No dependencies; Foundry globals are replaced by the injected notify/log.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { guardHandler } from "../scripts/guard.js";

function recorder() {
  const notified = [];
  const logged = [];
  return {
    notified,
    logged,
    options: {
      notify: () => notified.push(true),
      log: (error) => logged.push(error),
    },
  };
}

test("a failing handler notifies once, logs the error once, and does not reject", async () => {
  const r = recorder();
  const boom = new Error("no weapon selected");
  const handler = guardHandler(async () => {
    throw boom;
  }, r.options);

  await assert.doesNotReject(handler({}));
  assert.equal(r.notified.length, 1);
  assert.deepEqual(r.logged, [boom]);
});

test("a handler that throws synchronously is caught the same way", async () => {
  const r = recorder();
  const handler = guardHandler(() => {
    throw new Error("sync");
  }, r.options);

  await assert.doesNotReject(handler({}));
  assert.equal(r.notified.length, 1);
  assert.equal(r.logged.length, 1);
});

test("a working handler gets the event, and nothing is notified or logged", async () => {
  const r = recorder();
  const seen = [];
  const event = { type: "click" };
  const handler = guardHandler(async (e) => {
    seen.push(e);
  }, r.options);

  await handler(event);
  assert.deepEqual(seen, [event]);
  assert.equal(r.notified.length, 0);
  assert.equal(r.logged.length, 0);
});

test("the next call still runs after a failure", async () => {
  const r = recorder();
  let calls = 0;
  const handler = guardHandler(async () => {
    calls += 1;
    if (calls === 1) throw new Error("first click fails");
  }, r.options);

  await handler({});
  await handler({});
  assert.equal(calls, 2);
  assert.equal(r.notified.length, 1);
});

test("the synchronous part of the handler runs before the wrapper returns", () => {
  // Handlers call event.preventDefault() before their first await; that has
  // to happen while the browser is still dispatching the event.
  const r = recorder();
  let prevented = false;
  const handler = guardHandler(async () => {
    prevented = true;
    await null;
  }, r.options);

  handler({});
  assert.equal(prevented, true);
});
