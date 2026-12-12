// Amer Karim Probability Calculator - a probability from a count, the complement, the union of two events
// with the overlap taken out once, conditional probability, whether two events are independent, and the
// odds that go with a probability (no DOM)
(function (root) {
  'use strict';

  function chance(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error((name || 'الاحتمال') + ' لازم يكون رقم');
    if (n < 0 || n > 1) throw new Error((name || 'الاحتمال') + ' لازم يكون بين صفر وواحد');
    return n;
  }

  function count(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (Math.floor(n) !== n) throw new Error(name + ' لازم يكون عدد صحيح');
    if (n < 0) throw new Error(name + ' مش ممكن يكون سالب');
    return n;
  }

  function fromCounts(favourable, total) {
    var f = count(favourable, 'عدد الحالات المناسبة');
    var t = count(total, 'عدد الحالات الكلي');
    if (t === 0) throw new Error('عدد الحالات الكلي مش ممكن يكون صفر');
    if (f > t) throw new Error('عدد الحالات المناسبة أكبر من الكلي');
    return { probability: f / t, favourable: f, total: t, against: (t - f) / t };
  }

  function complement(p) {
    return 1 - chance(p);
  }

  function union(pA, pB, pBoth) {
    var a = chance(pA, 'احتمال الأول');
    var b = chance(pB, 'احتمال التاني');
    var both = pBoth === undefined ? 0 : chance(pBoth, 'احتمال الاتنين مع بعض');
    var u = a + b - both;
    if (u > 1 + 1e-12) throw new Error('الاتحاد طلع أكبر من واحد، راجع احتمال الاتنين مع بعض');
    return { union: Math.min(u, 1), overlap: both };
  }

  function intersection(pA, pB) {
    return chance(pA, 'احتمال الأول') * chance(pB, 'احتمال التاني');
  }

  function conditional(pBoth, pGiven) {
    var b = chance(pBoth, 'احتمال الاتنين مع بعض');
    var g = chance(pGiven, 'احتمال الشرط');
    if (g === 0) throw new Error('احتمال الشرط مش ممكن يكون صفر');
    if (b > g + 1e-12) throw new Error('احتمال الاتنين أكبر من احتمال الشرط، وده مستحيل');
    return b / g;
  }

  function independent(pA, pB, pBoth) {
    var a = chance(pA, 'احتمال الأول');
    var b = chance(pB, 'احتمال التاني');
    var both = chance(pBoth, 'احتمال الاتنين مع بعض');
    var expected = a * b;
    return { expected: expected, actual: both, independent: Math.abs(both - expected) < 1e-12, difference: both - expected };
  }

  function mutuallyExclusive(pBoth) {
    return chance(pBoth, 'احتمال الاتنين مع بعض') === 0;
  }

  function odds(p) {
    var v = chance(p);
    if (v === 0) return { forEvent: 0, againstEvent: Infinity, text: '0 : 1' };
    if (v === 1) return { forEvent: Infinity, againstEvent: 0, text: '1 : 0' };
    return { forEvent: v / (1 - v), againstEvent: (1 - v) / v, text: v / (1 - v) + ' : 1' };
  }

  function atLeastOne(p, trials) {
    var v = chance(p, 'احتمال المحاولة الواحدة');
    var n = count(trials, 'عدد المحاولات');
    if (n === 0) throw new Error('عدد المحاولات لازم يكون واحد على الأقل');
    return 1 - Math.pow(1 - v, n);
  }

  var api = {
    fromCounts: fromCounts,
    complement: complement,
    union: union,
    intersection: intersection,
    conditional: conditional,
    independent: independent,
    mutuallyExclusive: mutuallyExclusive,
    odds: odds,
    atLeastOne: atLeastOne
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ProbabilityTool = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);