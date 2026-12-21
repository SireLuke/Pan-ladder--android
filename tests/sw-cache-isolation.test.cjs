const {test} = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
test("activation preserves unrelated caches and claims clients", async () => {
  const handlers = {}, deleted = [];
  const current = source.match(/const VERSION = "([^"]+)"/)[1];
  let claimed = false, pending;
  vm.runInNewContext(source, {
    self: {addEventListener: (name, fn) => handlers[name] = fn,
      clients: {claim: () => {claimed = true;}}},
    caches: {keys: async () => [current, "pan-ladder-v0.0.1", "other-app", "pan-ladder-other"],
      delete: async key => deleted.push(key)}
  });
  handlers.activate({waitUntil: p => pending = p});
  await pending;
  assert.deepEqual(deleted, ["pan-ladder-v0.0.1"]);
  assert.equal(claimed, true);
});
test("fetch reads only current cache", async () => {
  const handlers = {}, opened = [];
  const current = source.match(/const VERSION = "([^"]+)"/)[1];
  const hit = {};
  let pending;
  vm.runInNewContext(source, {
    URL, location: {origin: "https://example.test"},
    self: {addEventListener: (name, fn) => handlers[name] = fn},
    caches: {open: async key => {opened.push(key); return {match: async () => hit};}}
  });
  handlers.fetch({request: {method: "GET", url: "https://example.test/a"}, respondWith: p => pending = p});
  assert.equal(await pending, hit);
  assert.deepEqual(opened, [current]);
});
