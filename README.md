# Amer Karim - Probability and Counting Calculator

The Thanawiya probability and statistics chapter as a working page: factorials, permutations,
combinations, the binomial probability and its whole table, "at least" and "at most", the expected
value and variance of a binomial, independent events, z scores and the normal curve. Every number on
the page comes from `lib.js`, the file the test suite runs.

Built by **Amer Karim**.

- Live page: https://amerkarim2.github.io/Amer-Karim-Probability-Calculator/
- Source: https://github.com/amerkarim114-hab/Amer-Karim-Probability-Calculator

## Worked examples the tests assert

- **Factorials:** 5! = **120**, 10! = **3,628,800**, 0! = 1, and 170! is the largest that fits a
  double; 171 is refused rather than returned as Infinity.
- **Counting:** 5P2 = **20**, 10P3 = **720**, 52C5 = **2,598,960**, 30C15 = **155,117,520**.
- **Binomial:** 10 trials, 3 successes, p = 0.5 gives **0.1171875**; p = 0 and k = 0 gives **1**.
- **A binomial table sums to 1** for (10, 0.3), (20, 0.5) and (8, 0.9).
- **"At least k" plus "at most k − 1" is exactly 1** at k = 0, 1, 5 and 10.
- **Expected value** of 10 trials at p = 0.3 is **3**, variance **2.1**.
- **Independent events:** two coins give **0.25**, three events 0.9, 0.8, 0.5 give **0.36**.
- **Normal curve:** z = 0 gives **0.5**, 1.96 gives **0.975**, one sigma covers **0.6827**, two
  **0.9545**, three **0.9973**, and the curve is symmetric to 1e-7.

## What the tests also check

- nCr is symmetric and obeys Pascal's identity across every pair up to n = 30, and nPr = nCr × r! is
  exact while the numbers fit a double, then consistent relatively beyond that (above 2^53 the doubles
  themselves cannot be exact, which the tests state rather than hide).
- The normal CDF is monotone and stays inside 0 and 1 across z from −4 to 4.
- Refusals with a reason: a factorial above 170, a negative or fractional factorial, r above n, a
  probability outside 0 to 1, k outside 0 to n, an empty list of independent events, and a standard
  deviation of zero or less.

This repo needed no bug fix in the library: the suite passed against the shipped code once my own test
loop was corrected (it asked for a combination above n, and it demanded exact equality where doubles
cannot give it).

## Tests

```bash
npm test          # node --test, 11 groups
```

## Layout

```
index.html   the page: one panel per operation
lib.js       the library (browser global ProbCore, or require in Node)
test/        node:test suite against lib.js
```

## Limits

- Counting uses doubles, so results above 2^53 are approximate; the tool's own 170 limit on factorials
  is there for the same reason.
- The normal curve uses the Abramowitz-Stegun error function, accurate to about 1.5e-7.
- The binomial is exact arithmetic up to the same double limit; no log-space computation.

## License

MIT, Copyright (c) 2026 Amer Karim. See [LICENSE](LICENSE).
