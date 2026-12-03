# Elliptic-curve pilot: murmurations, and a per-curve amplitude law

*NMR data-driven pilot, 2026-11-30. Family: y² = x³ + ax + b. All numbers come from scripts in `pilots/` and are reproducible.*

## Summary

1. **Calibration passed, at two levels.**
   - We reproduce murmurations: root-number-weighted a_p averages oscillate in u = p/N, flip sign with the root number, and do not depend on the conductor window (5k to 200k). Individual bins reach |z| up to 24.
   - We also reproduce the specific Bessel structure that Sawin–Sutherland (2025) predict for this family. The zeros match J₁(4π√u) to about 0.01. The fitted leading coefficient is 16.1 ± 0.2; their local factors predict 16.2. Over all integers n, the average has leading amplitude **6.26 ± 0.04**; their Prop. 7 predicts **2π = 6.283**.
2. **Hunt.**
   - Several probes came back null or turned out to be known. Details in the exploration section.
   - The best candidate is a **per-curve amplitude law**. A curve's contribution to the prime murmuration is proportional to **B(E)·P(E)**:
     - B(E) = ∏ p/(p−1) over additive primes × ∏ (p+1)/p over multiplicative primes;
     - P(E) = ∏_{good p}(1 − a_{p²}(E)/p²). To first order this is the inverse edge value of the symmetric-square L-function, i.e. a Petersson-norm / harmonic weight. The log-correlation with the exact value is 0.98, but the amplitude follows P exactly and L(Sym²) only approximately; see §3.
   - Grouping curves by P(E) changes the amplitude by a factor of 3.3. The law predicts this with no free parameter, on two independent samples.
   - It also explains the reduction-type, Tamagawa and torsion modulations of murmuration amplitude. Wachs (2026) reported those empirically without a formula.
3. **Honest placement: 1 on the 0–5 ladder** (true, and not stated anywhere we could find). It is a corollary-level refinement of Sawin–Sutherland's local-factor framework, and an expert in that framework could likely derive it quickly. The way to a 2 is in the last section.

---

## 1. Calibration: reproducing murmurations

**Data.** We used 3,554 curves from `curves.jsonl` (|a|, |b| ≤ 60) with conductor in five windows: [5k, 10k), [10k, 20k), [20k, 40k), [50k, 100k) and [100k, 200k). Our table only stops at p < 500, while murmurations live at p ≈ N. So for each curve we computed a_p for every good prime p < 3N with PARI `ellan` (`murmur_calib.py`). We binned by each curve's own u = p/N, with bin width 0.02. Errors are clustered by curve.

**Result: reproduced, clearly.** The statistic is unnormalized E[w·a_p] in bins of u (`calib_report.txt`):

| u bin | E[w a_p] | z | E[a_p \| w=+1] | E[a_p \| w=−1] |
|---|---|---|---|---|
| 0.0–0.1 | +0.86 | +23.6 | +0.23 | −1.45 |
| 0.1–0.2 | −1.87 | −23.9 | −2.39 | +1.39 |
| 0.4–0.5 | +3.21 | +22.8 | +2.74 | −3.65 |
| 0.8–0.9 | −3.40 | −18.0 | −4.06 | +2.79 |
| 1.3–1.4 | +3.38 | +13.1 | +2.52 | −4.17 |
| 2.0–2.1 | −4.97 | −15.0 | −5.59 | +4.39 |
| 2.8–2.9 | +5.48 | +14.3 | +5.57 | −5.40 |

- **Mirror symmetry:** the w = +1 and w = −1 averages are near mirror images.
- **Scale invariance:** the curve is the same in each conductor window. For example, the 0.4–0.5 bin reads +3.20, +3.58, +3.41, +3.23 and +3.16 across windows that span a factor of 40 in N. This scale invariance in p/N is the defining property of murmurations (He–Lee–Oliver–Pozdnyakov 2022).

**Shape: Sawin–Sutherland, not Zubrilina** (`shape_fit.py`, `multi_fit.py`).

| | zeros of E[w a_p] in u |
|---|---|
| our data (original box) | 0.090, 0.317, 0.656, 1.135, 1.718, 2.449 |
| our data (fresh box, §3) | 0.094, 0.318, 0.675, 1.144, 1.722, 2.447 |
| zeros of J₁(4π√u) | 0.093, 0.312, 0.655, 1.124, 1.718, 2.437 |
| Zubrilina's weight-2 newform density (squarefree N) | 0.213, 0.226, 0.696, 1.05, 2.00, 2.28 |

- **Single-term fit:** A·√u·J₁(4π√u) gives A = 15.76 ± 0.22, χ² = 287 on 74 degrees of freedom. Zubrilina's M₂ shape gives χ² = 3,282.
- **Lower-frequency terms:** adding J₁(4π√u/3) and J₁(4π√u/5) gives B₃ = +0.78 ± 0.14 (5.5σ) and B₅ = +0.42 ± 0.15, and χ² drops to 231. These are the q = 3 and q = 5 terms of Sawin–Sutherland's Conjecture 1.
- **Leading coefficient:** their q = m terms all share the frequency J₁(4π√u). With their Lemma 28 local values, the coefficient is 2π·∏_p(1 + c_p/p²) ≈ 2π × 2.58 ≈ **16.2**. We measure **16.1 ± 0.2** (with a constant term in the fit).
- **All-integer average:** over all n (not just primes) near uN, the fitted amplitude is **6.26 ± 0.04**. Their Prop. 7 leading term is **2π = 6.283**. This is a 0.4% check of a 2025 conjecture on data they did not use.

So the pipeline sees murmurations and resolves the fine structure of the current best theory of them.

## 2. What we explored

| # | Probe | Result | Verdict |
|---|---|---|---|
| 1 | Rank and root number vs disc sign, sign of a or b, a, b mod 3 and 4, b a square, torsion (14,628 curves) | b a square → P(rank ≥ 2) 0.47 vs 0.16; disc > 0 → higher rank; torsion lowers rank | known (visible points, BMSW 2007, BSD heuristics) |
| 2 | Symmetric square: E[a_p²/p − 1] at p ~ N, by root number | every bin within ±0.004, noise ±0.0015 | null; expected, since Sym² has conductor ~N² |
| 3 | Odd-part Atkin–Lehner sign w·ε₂ at scale p/N′ (N′ = odd part of N) | first look showed a 3σ oscillation. It came entirely from curves with ord₂N = 2, which all have ε₂ = −1 (2,062 of 2,062; that is tame inertia of order 3, ε₂ = (−3/2) = −1). With e₂ ≥ 3, every bin has \|z\| ≤ 1.6 | null: only the full root number murmurates in this family (amplitude bound ≈ 0.15) |
| 4 | Pure J₁(4π√u) shape (zeros within 0.01) | looked like a "huh" at first | known: Sawin–Sutherland's leading term (q = 2 harmonic killed by ℓ̂₂,₀ ≈ 2⁻⁹) |
| 5 | Rank split at the same root number | r2 − r0 = −2.19 ± 0.10 at u < 0.2; r3 − r1 = −2.44 ± 0.20 (13 rank-3 curves). Unweighted mean ≈ −0.5 at all u, about 75% of it from the 16.7% of rank-2 curves | explicit-formula heuristic (−1 per extra central zero). In this family it partly accounts for Sawin–Sutherland's flagged "persistent downward bias" |
| 6 | Amplitude by local reduction type | ratio vs good reduction: additive 3 → 1.57/1.45, 5 → 1.19/1.28, 7 → 1.19/1.20; multiplicative 5 → 1.20/1.21, 7 → 1.07/1.12; 2-adic exponent 2…8 → flat; good at 2 (65 curves) → about ½ | matches p/(p−1) (additive) and (p+1)/p (multiplicative), which follow from Sawin–Sutherland Def. 6 |
| 7 | **Amplitude vs per-curve P(E)** | factor-3.3 modulation, exactly proportional to P, with no free parameter | **candidate (§3)** |

## 3. The candidate: per-curve murmuration amplitude

### Statement (conjecture)

Let 𝓕 be the curves y² = x³ + Ax + B ordered by height. Let 𝓢 ⊂ 𝓕 be any subfamily cut out by conditions on reduction data at finitely many primes, for example "additive at 3", "good at p with a_p = 4 for all p < 500", or "torsion ≠ 1". For E ∈ 𝓢 define

- **B(E)** = ∏_{p² | N} p/(p−1) · ∏_{p ∥ N} (p+1)/p,
- **P(E)** = ∏_{p ∤ N} (1 − a_{p²}(E)/p²), where a_{p²} = a_p² − p. This product converges conditionally, and in practice we truncate it at p < 500. Up to O(p⁻²) per factor it is the inverse Euler product of L(Sym² E, s) at the edge s = 2 (arithmetic normalization), i.e. approximately a harmonic (Petersson) weight. The data prefer P itself over the exact L-value (see the exact symmetric-square check below).

Then, for primes p ≈ uN(E),

  avg_{E∈𝓢} ε(E)·a_p(E) = 2π · avg_{E∈𝓢}[ B(E)·P(E) ] · √u·J₁(4π√u) + (terms in J₁(4π√u·m/q) with m ≠ q) + o(1).

Equivalently: weight each curve by 1/(B(E)P(E)) and the leading murmuration amplitude becomes the universal constant 2π for every such subfamily. In contrast:

- the average of ε·a_n over **all** integers n ≈ uN needs no weight: its amplitude is 2π, with no dependence on B or P;
- over n **coprime to N** the amplitude carries B but not P.

In words: the root-number correlation of all a_n is universal. Restricting to n coprime to N reweights each curve by its bad-prime factor. Restricting to primes also reweights by the curve's Sym² Euler product. As a result, the natural average of elliptic-curve murmurations is in effect a harmonically weighted average.

### Evidence

Fitted leading amplitude, with each curve weighted by 1/B (left) or 1/(B·P) (right). Under the law, A(1/B) ≈ 2π·mean(P) and A(1/(BP)) ≈ 2π. Scripts: `sym2_test.py`, `phi_law.py`.

Original box (3,554 curves, |a|, |b| ≤ 60):

| group | n | mean P | A, weight 1/B | A / mean P | A, weight 1/(BP) |
|---|---|---|---|---|---|
| all | 3554 | 1.016 | 6.06 ± 0.09 | 5.96 | 5.96 ± 0.18 |
| P low tercile | 1184 | 0.478 | **2.78 ± 0.17** | 5.81 | 5.75 ± 0.50 |
| P mid tercile | 1185 | 1.038 | **6.37 ± 0.15** | 6.13 | 6.10 ± 0.14 |
| P high tercile | 1185 | 1.531 | **9.14 ± 0.17** | 5.97 | 6.00 ± 0.11 |
| torsion > 1 | 349 | 1.260 | 7.15 ± 0.32 | 5.67 | 5.73 ± 0.28 |
| 3 good / 3 additive | 2169 / 1385 | 1.02 / 1.01 | 5.93 / 6.26 | 5.81 / 6.22 | 5.84 / 6.15 |
| control: terciles of truncated L(E,1) product | 1184 each | 1.03 / 1.14 / 0.88 | 5.89 / 6.56 / 5.72 | 5.74 / 5.74 / 6.51 | — |

**Fresh test data, outside the original box** (3,969 new curves with 61 ≤ max(|a|, |b|) ≤ 150, no pair equivalent to one in the old box, N ∈ [10⁴, 2·10⁵); `fresh_box.py`):

| group | n | mean P | A, weight 1/B | A / mean P | A, weight 1/(BP) |
|---|---|---|---|---|---|
| all | 3969 | 1.031 | 6.51 ± 0.08 | 6.32 | 6.43 ± 0.15 |
| P low | 1323 | 0.519 | **3.28 ± 0.15** | 6.33 | 6.73 ± 0.43 |
| P mid | 1323 | 1.051 | **6.68 ± 0.13** | 6.36 | 6.33 ± 0.12 |
| P high | 1323 | 1.523 | **9.46 ± 0.14** | 6.21 | 6.26 ± 0.10 |
| torsion > 1 | 617 | 1.252 | 7.54 ± 0.21 | 6.02 | 6.02 ± 0.18 |
| 3 good / 3 additive | 2154 / 1815 | 1.05 / 1.01 | 6.59 / 6.41 | 6.30 / 6.33 | 6.56 / 6.28 |
| control (L(E,1) terciles) | 1323 each | 1.05 / 1.16 / 0.89 | 6.44 / 7.01 / 6.13 | 6.14 / 6.07 / 6.90 | — |

All-integer and coprime averages on the fresh data (`fresh_alln.py`, `alln_test.py`), unweighted:

| group | mean P | mean B | A over all n | A over n coprime to N |
|---|---|---|---|---|
| all | 1.031 | 2.745 | **6.26 ± 0.04** | 16.34 ± 0.09 |
| P low / mid / high | 0.52 / 1.05 / 1.52 | 2.65 / 3.05 / 2.54 | 6.15 / 6.26 / 6.29 | 15.6 / 18.3 / 15.4 (tracks B, not P) |
| 3 good / 3 additive | 1.05 / 1.01 | 2.24 / 3.34 | 6.27 / 6.27 | 13.9 / 20.8 |

What the tables show:

- **The P law, in numbers.** The amplitude varies by 3.3× across P terciles (2.78 → 9.14 and 3.28 → 9.46). A/mean P stays constant at 5.8–6.1 (original) and 6.2–6.4 (fresh); the universal value is 2π = 6.28.
- **The control product doesn't do it.** The truncated L(E,1) product does not sort amplitudes. Its terciles differ only through their correlation with P, and A/mean P stays constant.
- **Torsion.** The torsion excess (+18% to +20% raw) disappears after weighting by P, because torsion curves have larger P.
- **3-adic type.** The 1.5× gap between good and additive reduction at 3 disappears after weighting by B.
- **All-n.** The all-n amplitude is flat in everything and equals 2π to 0.4%.

### Literature check

- **Sawin & Sutherland, *Murmurations for elliptic curves ordered by height*, [arXiv 2504.12295](https://arxiv.org/abs/2504.12295) (2025).** This gives the explicit Bessel-sum density for this family. The local factors in our law come from their Definition 6 and Lemma 28: ℓ̂_{p,2} is −p²/(p−1) for additive, −p·a_{p²} for multiplicative, and a_{p²} for good reduction. Their Remark 14 conditions on good reduction at a finite set. They state only family-averaged factors (E[a_{p²}] etc.). As far as our reading goes, they do not state the per-curve form, the identification with the Sym² Euler product or harmonic weight, the conditional additive or multiplicative densities, or the all-n / coprime / prime contrast. They flag an unexplained downward bias and slow convergence of parity-split averages (see probe 5).
- **Wachs, *BSD Invariants and Murmurations of Elliptic Curves*, [arXiv 2603.04604](https://arxiv.org/abs/2603.04604) (March 2026).** In Cremona data, rank-0 curves with Tamagawa product 1 show lower-amplitude murmurations than those with product ≥ 5. They fit an empirical coefficient α_Tam = 0.26 ± 0.04, report "partial agreement" with Sawin–Sutherland, and give no formula. They call the torsion effect marginal after removing isogeny duplicates. Our law gives a parameter-free account of both effects, though only in our height family (Tamagawa products correlate with bad reduction types, i.e. with B; torsion with P).
- **Zubrilina, *Murmurations*, [arXiv 2310.07681](https://arxiv.org/abs/2310.07681) (Invent. Math. 2025).** Weight-2 newforms of squarefree level, proved via the trace formula. That density has a different shape (first zero ≈ 0.21) and does not apply to elliptic curves.
- **Martin, *Variations on murmurations*, [arXiv 2505.01093](https://arxiv.org/abs/2505.01093)** and **Lowry-Duda, *On murmurations and trace formulas*, [arXiv 2506.01640](https://arxiv.org/abs/2506.01640).** These cover local root numbers for N = pq, L-value-weighted averages, and (level 1) both L(1, Sym² f)-weighted and unweighted densities. The idea that natural and harmonic averages differ by L(1, Sym² f) is standard for newform families. Applying it per curve to elliptic-curve murmurations is what seems new.
- **Also scanned:** He–Lee–Oliver–Pozdnyakov (original, and the 2026 case study [arXiv 2603.09680](https://arxiv.org/abs/2603.09680)), Cowan ([arXiv 2408.12723](https://arxiv.org/abs/2408.12723)), and arXiv searches for murmuration + Bessel / reduction type / torsion / N/φ(N). We found no statement of the per-curve law.
- **Limits of the search:** web search plus partial reads of the papers. We could not read Sutherland's talk slides (download size limits), and part of Sawin–Sutherland was read only in summary. A specialist may know this as folklore.

### Exact symmetric-square check

We computed the exact L(Sym² E, 2) (PARI `lfunsympow`, arithmetic normalization, edge of the critical strip) for all 3,969 fresh curves. Scripts: `fresh_sym2.py`, `sym2_exact.py`, `cutoff_test.py`.

| predictor used for terciles | correlation with log P | predictor spread (high/low tercile) | amplitude spread | elasticity | A with full weight |
|---|---|---|---|---|---|
| **P(E)**, Sawin–Sutherland local product, p < 500 | 1 | 2.92 | 2.88 | **0.99** | 6.43 ± 0.15 |
| 1/L(Sym² E, 2) with bad Euler factors removed | 0.983 | 2.19 | 2.84 | ≈ 1.3 | **6.33 ± 0.11** |
| 1/L(Sym² E, 2), full | 0.807 | 2.69 | 2.27 | ≈ 0.8 | 5.72 ± 0.10 |

- **The precise factor is Sawin–Sutherland's.** Amplitude follows P(E) exactly: elasticity 0.97–1.03 for every truncation T = 10 … 500 on both samples. It follows the exact good-part Sym² value only approximately. The two differ by O(p⁻²) per prime, which matters at p = 3, 5, 7. For example, a curve with good (necessarily supersingular) reduction at 3 has factor 4/3 in P but 32/27 in L₃(Sym², 2)⁻¹. So the per-curve factor is the local factor 1 − a_{p²}(E)/p², and "inverse Sym² edge value / harmonic weight" is a good first-order description, not an identity.
- **Bad primes really are separate.** The full L-value, with bad Euler factors included, is a clearly worse predictor, and weighting by it alone does not remove the 3-adic gap (13.2 vs 18.7).
- **The universal constant is robust to the choice.** Weighting by the good-part Sym² value still gives 2π overall (6.33 ± 0.11) and collapses the 3-adic (6.36 / 6.30) and torsion (6.56 ± 0.19) splits.
- **Truncation.** Most of P's variation comes from the smallest good primes; truncating at T = 10 already gives elasticity 0.98. So these data can't tell whether the effective product is truncated near √N, as one would expect from where the q = m = p terms can act.

## 4. Placement on the ladder: **1**

- **Why not 0.** The per-curve statement is precise, parameter-free and confirmed on two independent samples. Grouping by P gives a 3.3× modulation at > 20σ, with no tuning. It also turns two published empirical observations (Tamagawa and torsion modulation, Wachs 2026) into consequences of one formula. We did not find it stated anywhere.
- **Why not 2.** It is a refinement inside Sawin–Sutherland's framework: condition on local data at all small primes simultaneously and read their local factors per curve. Someone who knows that paper would likely derive it in an afternoon and might call it expected. The harmonic-weight interpretation is natural, given that natural and harmonic averages of newforms differ by L(1, Sym²). It is not a new phenomenon in the sense of murmurations themselves.
- **Strength of evidence.** It holds for one height-ordered family in one conductor range (N ≤ 2·10⁵), not yet for conductor-ordered complete data.

## 5. What would make it stronger

1. **Conductor-ordered complete data (Cremona or LMFDB).** This needs a download, which is the author's call. The open question: if each curve is weighted by 1/(B·P) or by L(1, Sym² E), do the conductor-ordered elliptic-curve murmurations become a universal shape? And is that shape related to Zubrilina's harmonic (trace-formula) density? A yes would explain why elliptic-curve murmurations differ from newform murmurations: elliptic curves are a thin set that the natural ordering weights non-harmonically. That would plausibly be a 2.
2. **A proof** of the conditioned version of Sawin–Sutherland's Theorem 2 (smooth weights, n free of small primes). That is what their method handles.
3. **Bad primes stated exactly.** The exact Sym² value with bad factors is a worse predictor than B·P (§3). An open question is whether B·P equals some natural global invariant exactly, e.g. a Petersson norm with specific bad-prime corrections, or a modular-degree expression. If so, the law could be stated without Euler products.
4. **Other families:** torsion families y² = x(x² + ax + b), quadratic-twist and 1-parameter families. The law predicts their amplitudes from their P distributions alone.
5. **Larger heights,** to test Sawin–Sutherland's slow-convergence and bias issues. Our rank-split result (r2 − r0 ≈ −2) suggests rank ≥ 2 curves account for most of the bias in small boxes.

## Files (all in `pilots/`)

| file | what |
|---|---|
| `murmur_calib.py` → `murmur_calib.jsonl` | a_p for all p < 3N, original box, five conductor windows (3,554 curves) |
| `calib_report.py` → `calib_report.txt` | calibration tables |
| `shape_fit.py`, `multi_fit.py` | J₁ vs Zubrilina shape, zeros, multi-term Bessel fits |
| `local_rootno.py` → `local_rootno.jsonl` | local root numbers and conductor exponents at 2 and 3 |
| `murmur_partial.py`, `partial_analyze.py` | odd-part Atkin–Lehner probe (null) |
| `rank_split.py` | rank-conditioned averages and downward bias |
| `amp_by_group.py`, `phi_law.py` | amplitude by local type; B weighting |
| `fresh_box.py` → `fresh_box.jsonl`, `fresh_ap.py` → `fresh_ap.jsonl` | fresh test family (3,969 curves) |
| `sym2_test.py` | the P(E) law with the control (both samples) |
| `fresh_alln.py` → `fresh_alln.jsonl`, `alln_test.py` | all-n / coprime-n / primes contrast |
| `fresh_sym2.py` → `fresh_sym2.jsonl`, `sym2_exact.py` | exact L(Sym² E, 2) for the fresh curves; full vs good-part comparison |
| `cutoff_test.py` | P(E) truncation test (T = 10 … 500) |
| `murmur_analyze.py` | first-look tables (root-number split, Sym² probe) |
