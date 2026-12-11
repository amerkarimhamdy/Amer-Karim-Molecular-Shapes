// Amer Karim Molecular Shapes - the VSEPR shape from the electron pairs, and whether the bond is polar (no DOM)
(function (root) {
  'use strict';

  // bond pairs, lone pairs -> the shape, the angle and the hybridisation
  var SHAPES = {
    '2-0': { shape: 'linear', angle: 180 },
    '3-0': { shape: 'trigonal planar', angle: 120 },
    '2-1': { shape: 'bent', angle: 118 },
    '4-0': { shape: 'tetrahedral', angle: 109.5 },
    '3-1': { shape: 'trigonal pyramidal', angle: 107 },
    '2-2': { shape: 'bent', angle: 104.5 },
    '5-0': { shape: 'trigonal bipyramidal', angle: 90 },
    '4-1': { shape: 'see-saw', angle: 89 },
    '3-2': { shape: 'T-shaped', angle: 87 },
    '2-3': { shape: 'linear', angle: 180 },
    '6-0': { shape: 'octahedral', angle: 90 },
    '5-1': { shape: 'square pyramidal', angle: 85 },
    '4-2': { shape: 'square planar', angle: 90 }
  };

  var SYMMETRIC = ['linear', 'trigonal planar', 'tetrahedral', 'trigonal bipyramidal', 'square planar', 'octahedral'];

  // Pauling values, to two decimals, for the elements the course uses.
  var ELECTRONEGATIVITY = {
    H: 2.20, Li: 0.98, C: 2.55, N: 3.04, O: 3.44, F: 3.98,
    Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16,
    K: 0.82, Ca: 1.00, Fe: 1.83, Cu: 1.90, Zn: 1.65, Br: 2.96, I: 2.66, Ba: 0.89
  };

  function whole(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n !== Math.round(n)) throw new Error(name + ' لازم يكون عدد صحيح');
    if (n < 0) throw new Error(name + ' مينفعش يكون سالب');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }

  // The total number of electron pairs around the central atom.
  function electronPairs(bondPairs, lonePairs) {
    var b = whole(bondPairs, 'أزواج الروابط');
    var l = whole(lonePairs, 'الأزواج غير الرابطة');
    if (b < 1) throw new Error('لازم زوج رابط واحد على الأقل');
    if (b + l < 2) throw new Error('عدد الأزواج لازم يكون 2 على الأقل');
    if (b + l > 6) throw new Error('عدد الأزواج ' + (b + l) + ' أكبر من اللي الجدول بيغطيه (6)');
    return b + l;
  }

  function hybridisation(pairs) {
    var p = whole(pairs, 'عدد الأزواج');
    if (p === 2) return 'sp';
    if (p === 3) return 'sp2';
    if (p === 4) return 'sp3';
    if (p === 5) return 'sp3d';
    if (p === 6) return 'sp3d2';
    throw new Error('مفيش تهجين معروف لـ ' + p + ' أزواج');
  }

  // The shape of the molecule from the electron pairs around the central atom.
  function shape(bondPairs, lonePairs) {
    var b = whole(bondPairs, 'أزواج الروابط');
    var l = whole(lonePairs, 'الأزواج غير الرابطة');
    var total = electronPairs(b, l);
    var key = b + '-' + l;
    var found = SHAPES[key];
    if (!found) throw new Error('الشكل ده (' + b + ' زوج رابط و' + l + ' غير رابط) مش في الجدول');
    return {
      shape: found.shape,
      angle: found.angle,
      hybridisation: hybridisation(total),
      pairs: total,
      bondPairs: b,
      lonePairs: l
    };
  }

  function electronegativity(element) {
    var el = String(element === undefined || element === null ? '' : element).trim();
    if (!(el in ELECTRONEGATIVITY)) throw new Error('مفيش قيمة كهرسلبية محفوظة للعنصر ' + el);
    return ELECTRONEGATIVITY[el];
  }

  // The difference in electronegativity and the kind of bond it makes.
  function polarity(enA, enB) {
    var a = real(enA, 'الكهرسلبية الأولى');
    var b = real(enB, 'الكهرسلبية التانية');
    if (a < 0 || b < 0) throw new Error('الكهرسلبية مينفعش تكون سالبة');
    var d = tidy(Math.abs(a - b));
    var bond = d >= 1.8 ? 'ionic' : (d >= 0.4 ? 'polar covalent' : 'non-polar');
    return { difference: d, bond: bond };
  }

  function polarityBetween(elementA, elementB) {
    var p = polarity(electronegativity(elementA), electronegativity(elementB));
    return { difference: p.difference, bond: p.bond, first: elementA, second: elementB };
  }

  // A shape whose bonds cancel out is symmetric, so the molecule is not polar even with polar bonds.
  function isSymmetric(shapeName) {
    return SYMMETRIC.indexOf(String(shapeName)) >= 0;
  }

  function moleculePolar(bondIsPolar, shapeName) {
    if (!bondIsPolar) return false;
    return !isSymmetric(shapeName);
  }

  var api = {
    SHAPES: SHAPES,
    ELECTRONEGATIVITY: ELECTRONEGATIVITY,
    electronPairs: electronPairs,
    hybridisation: hybridisation,
    shape: shape,
    electronegativity: electronegativity,
    polarity: polarity,
    polarityBetween: polarityBetween,
    isSymmetric: isSymmetric,
    moleculePolar: moleculePolar
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.MolecularShapes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);