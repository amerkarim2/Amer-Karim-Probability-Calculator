import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

const close = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("a probability from a count", () => {
  const r = P.fromCounts(3, 12);
  close(r.probability, 0.25);
  close(r.against, 0.75);
  assert.equal(r.favourable, 3);
  assert.equal(r.total, 12);
  close(P.fromCounts(6, 6).probability, 1);
  close(P.fromCounts(0, 6).probability, 0);
});

test("the complement", () => {
  close(P.complement(0.25), 0.75);
  close(P.complement(0), 1);
  close(P.complement(1), 0);
});

test("the union takes the overlap out once", () => {
  close(P.union(0.5, 0.4, 0.2).union, 0.7);
  close(P.union(0.5, 0.4).union, 0.9);
  close(P.union(0.5, 0.5, 0).union, 1);
  close(P.union(0.5, 0.4, 0.2).overlap, 0.2);
});

test("independent events multiply", () => {
  close(P.intersection(0.5, 0.5), 0.25);
  close(P.intersection(0.2, 0.3), 0.06);
  const check = P.independent(0.5, 0.5, 0.25);
  assert.equal(check.independent, true);
  close(check.expected, 0.25);
  assert.equal(P.independent(0.5, 0.5, 0.4).independent, false);
});

test("conditional probability", () => {
  close(P.conditional(0.2, 0.5), 0.4);
  close(P.conditional(0.5, 0.5), 1);
});

test("mutually exclusive and the odds", () => {
  assert.equal(P.mutuallyExclusive(0), true);
  assert.equal(P.mutuallyExclusive(0.1), false);
  close(P.odds(0.25).forEvent, 1 / 3);
  close(P.odds(0.25).againstEvent, 3);
  assert.equal(P.odds(0).text, "0 : 1");
  assert.equal(P.odds(1).text, "1 : 0");
});

test("at least one success in n tries", () => {
  close(P.atLeastOne(0.5, 1), 0.5);
  close(P.atLeastOne(0.5, 2), 0.75);
  close(P.atLeastOne(1 / 6, 6), 1 - Math.pow(5 / 6, 6));
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => P.fromCounts(5, 4), /أكبر من الكلي/);
  assert.throws(() => P.fromCounts(1, 0), /مش ممكن يكون صفر/);
  assert.throws(() => P.fromCounts(1.5, 4), /عدد صحيح/);
  assert.throws(() => P.fromCounts(-1, 4), /سالب/);
  assert.throws(() => P.complement(1.5), /بين صفر وواحد/);
  assert.throws(() => P.union(0.8, 0.8, 0.1), /أكبر من واحد/);
  assert.throws(() => P.conditional(0.3, 0.2), /مستحيل/);
  assert.throws(() => P.conditional(0.1, 0), /مش ممكن يكون صفر/);
  assert.throws(() => P.atLeastOne(0.5, 0), /واحد على الأقل/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.ProbabilityTool.fromCounts, "function");
  close(box.ProbabilityTool.fromCounts(3, 12).probability, 0.25);
  close(box.ProbabilityTool.atLeastOne(0.5, 2), 0.75);
});