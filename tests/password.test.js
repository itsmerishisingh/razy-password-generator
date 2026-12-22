import test from "node:test";
import assert from "node:assert/strict";
import { buildPool, generatePassword, entropyBits, strengthLabel } from "../src/password.js";

test("pool respects selected sets", () => {
  assert.equal(buildPool({ lower: true, upper: false, digits: false }), "abcdefghijklmnopqrstuvwxyz");
  assert.match(buildPool({ symbols: true }), /!/);
});

test("generated password has requested length and each selected type", () => {
  const password = generatePassword({ length: 20, lower: true, upper: true, digits: true, symbols: true });
  assert.equal(password.length, 20);
  assert.match(password, /[a-z]/);
  assert.match(password, /[A-Z]/);
  assert.match(password, /[0-9]/);
  assert.match(password, /[^A-Za-z0-9]/);
});

test("length is clamped to a safe range", () => {
  assert.equal(generatePassword({ length: 2 }).length, 4);
  assert.equal(generatePassword({ length: 999 }).length, 128);
});

test("excluding ambiguous characters removes look-alikes", () => {
  const password = generatePassword({ length: 64, symbols: true, excludeAmbiguous: true });
  assert.doesNotMatch(password, /[Il1O0]/);
});

test("no selected set throws a clear error", () => {
  assert.throws(
    () => generatePassword({ lower: false, upper: false, digits: false, symbols: false }),
    /at least one/,
  );
});

test("entropy and strength labels increase with size", () => {
  assert.equal(entropyBits("abcd", 26), 19);
  assert.equal(strengthLabel(30), "Weak");
  assert.equal(strengthLabel(120), "Excellent");
});
