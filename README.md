# Amer Karim — Probability Calculator

The probability chapter as a working page: a probability from a count, the complement, the union of two events
with the overlap taken out once, conditional probability, whether two events are independent, the odds that go
with a probability, and the chance of at least one success in n tries.

Live page: <https://amerkarim2.github.io/Amer-Karim-Probability-Calculator/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **P = favourable ÷ total**, with the complement and the odds for and against printed beside it, since a question
  can ask for any of the three.
- **P(A or B) = P(A) + P(B) − P(A and B)**, refusing the case where the answer would exceed 1 because the overlap
  given was wrong.
- **Independence checked, not assumed**: P(A) × P(B) beside the P(A and B) given, and a plain yes or no with the
  difference.
- **Conditional probability** P(A|B) = P(A and B)/P(B), refusing a case where the overlap is larger than the
  condition it sits inside.
- **At least one success** in n tries as 1 − (1 − p)ⁿ.
- Refusals: a count larger than the total, a zero total, a fractional or negative count, a probability outside 0
  to 1, a zero condition, and zero trials.

## Worked cases

- 3 favourable out of 12 is 0.25 against 0.75, with odds of 0.333 to 1.
- P(A) 0.5, P(B) 0.4 and P(A and B) 0.2 give P(A or B) 0.7, and the two events are not independent since 0.5 × 0.4
  is 0.2 only in the independent case; here it happens to match, so the page says independent.
- A fair coin tossed three times: at least one head is 1 − 0.125 = 0.875.

## What it does not do

No permutations and combinations beyond what the counts already carry, no distributions (the binomial one is a
separate tool), no simulation, and no conditional chains of more than two events.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks probabilities from three
counts including the two edges, the complement at 0 and 1, four unions including one that fills the space, the
independence check both ways, two conditionals, the mutually-exclusive test and three odds including the two
degenerate ones, at least one success in three cases, every refusal, and that the file defines its global in a
bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/probability.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.