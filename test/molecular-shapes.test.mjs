import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const M = require("../lib.js");

test("counting the electron pairs", () => {
  assert.equal(M.electronPairs(4, 0), 4);
  assert.equal(M.electronPairs(3, 1), 4);
  assert.equal(M.electronPairs(2, 3), 5);
  assert.throws(() => M.electronPairs(0, 2), /زوج رابط واحد/);
  assert.throws(() => M.electronPairs(1, 0), /2 على الأقل/);
  assert.throws(() => M.electronPairs(5, 2), /أكبر من/);
  assert.throws(() => M.electronPairs(2.5, 1), /عدد صحيح/);
  assert.throws(() => M.electronPairs(-1, 2), /سالب/);
});

test("the hybridisation that goes with the number of pairs", () => {
  assert.equal(M.hybridisation(2), "sp");
  assert.equal(M.hybridisation(3), "sp2");
  assert.equal(M.hybridisation(4), "sp3");
  assert.equal(M.hybridisation(5), "sp3d");
  assert.equal(M.hybridisation(6), "sp3d2");
  assert.throws(() => M.hybridisation(7), /مفيش تهجين/);
});

test("the shapes the course uses", () => {
  const methane = M.shape(4, 0);
  assert.equal(methane.shape, "tetrahedral");
  assert.equal(methane.angle, 109.5);
  assert.equal(methane.hybridisation, "sp3");
  assert.equal(methane.pairs, 4);
  assert.equal(M.shape(3, 0).shape, "trigonal planar");
  assert.equal(M.shape(3, 0).angle, 120);
  const ammonia = M.shape(3, 1);
  assert.equal(ammonia.shape, "trigonal pyramidal");
  assert.equal(ammonia.angle, 107);
  const water = M.shape(2, 2);
  assert.equal(water.shape, "bent");
  assert.equal(water.angle, 104.5);
  assert.equal(M.shape(2, 0).shape, "linear");
  assert.equal(M.shape(2, 0).angle, 180);
  assert.equal(M.shape(6, 0).shape, "octahedral");
  assert.equal(M.shape(4, 2).shape, "square planar");
  assert.equal(M.shape(5, 0).shape, "trigonal bipyramidal");
  assert.equal(M.shape(2, 3).shape, "linear", "three lone pairs leave the two bonds straight");
});

test("a combination that is not in the table is refused", () => {
  assert.throws(() => M.shape(5, 2), /أكبر من/, "seven pairs is past the table, caught before the lookup");
  assert.throws(() => M.shape(1, 1), /مش في الجدول/, "two pairs with one lone pair is not a shape");
});

test("the kind of bond from the difference in electronegativity", () => {
  assert.equal(M.polarity(2.2, 2.55).bond, "non-polar", "carbon and hydrogen are close");
  assert.equal(M.polarity(2.2, 2.55).difference, 0.35);
  assert.equal(M.polarity(2.2, 3.16).bond, "polar covalent", "hydrogen chloride");
  assert.equal(M.polarity(0.93, 3.16).bond, "ionic", "sodium chloride");
  assert.equal(M.polarity(1.9, 1.9).bond, "non-polar");
  assert.equal(M.polarity(1.9, 1.9).difference, 0);
  assert.throws(() => M.polarity(-1, 2), /سالبة/);
});

test("the electronegativity of an element, and the bond between two", () => {
  assert.equal(M.electronegativity("O"), 3.44);
  assert.equal(M.electronegativity(" Cl "), 3.16, "spaces are ignored");
  assert.throws(() => M.electronegativity("Xx"), /مفيش قيمة كهرسلبية/);
  const hcl = M.polarityBetween("H", "Cl");
  assert.equal(hcl.difference, 0.96);
  assert.equal(hcl.bond, "polar covalent");
  assert.equal(M.polarityBetween("Na", "Cl").bond, "ionic");
  assert.equal(M.polarityBetween("C", "H").bond, "non-polar");
});

test("which shapes cancel their bonds out", () => {
  assert.equal(M.isSymmetric("tetrahedral"), true);
  assert.equal(M.isSymmetric("linear"), true);
  assert.equal(M.isSymmetric("bent"), false);
  assert.equal(M.isSymmetric("trigonal pyramidal"), false);
  assert.equal(M.moleculePolar(true, "tetrahedral"), false, "four polar bonds pulling evenly cancel out");
  assert.equal(M.moleculePolar(true, "bent"), true, "but not in water");
  assert.equal(M.moleculePolar(false, "bent"), false, "a bond with no polarity makes no polar molecule");
  assert.equal(M.moleculePolar(true, "linear"), false, "carbon dioxide is not polar");
});