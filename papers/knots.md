# NMR knot pilot: report

**Date:** 2026-11-30. **Author:** Claude (Opus 5.5), knot-pilot session.

**Data**
- `pilots/knots.jsonl`: the first 20,000 knots of SnapPy's HTLinkExteriors. That is every prime knot with 3–13 crossings plus K14a1–K14a7035.
- Held-out sets, none used for fitting:
  - 14-crossing census knots outside the table;
  - random knot diagrams;
  - random braids;
  - explicit twist families.

**Code** is in `pilots/knots_work/`; the files are listed at the end.

**Sign convention.** The table's `signature` is the negative of the standard signature. K3a1 is the right-handed trefoil: its braid is the positive σ₁³, its writhe is +3, and τ = +1, yet the table stores +2. Below, σ always means the standard signature, so σ(right-handed trefoil) = −2. With this convention τ = −σ/2 holds on all 13,736 alternating knots in the table.

---

## Summary

**1. Calibration: I reproduced the DJLT natural-slope relation.**
- On 19,961 hyperbolic knots, corr(slope, σ) = 0.970.
- The median of |slope/2 − σ| is 0.62 and the maximum is 2.77.
- |2σ − slope| does not grow with volume.
- The largest value of |2σ − slope| / (vol·inj⁻³) is 0.14. That is below the 0.234 DJLT observed and their conjectured constant 0.3.

**2. The finding: the slope follows the whole Levine–Tristram signature function, not only its value at −1.** Define

> **S₁(K) = −π ∫₀^π σ_K(e^{iθ}) cos θ dθ = π · Σ J_K(θ) sin θ,**

where J_K(θ) is the jump of the Levine–Tristram signature at a root e^{iθ} of the Alexander polynomial and the sum runs over 0 < θ < π. S₁ is −π² times the first Fourier cosine coefficient of the signature function. It is a real-valued concordance invariant, additive under connected sum.

How I found it and what supports it:
- **A free fit found the weight.** I fitted the weight w(θ) in slope ≈ Σ J·w(θ) with no assumed shape. It came out arch-shaped, close to π·sin θ; the best single multiplier on sin θ was 3.012 (π = 3.142).
- **Held-out data confirm it,** with no refitting:
  - 14-crossing knots: mean error 1.63 → 1.08 (alternating) and 1.19 → 1.05 (non-alternating).
  - Random positive-leaning braids: mean error 2.22 → 0.54.
  - Large random diagrams (mean 39 crossings): a modest 1.89 → 1.69.
- **Torus knots.** S₁(T(p,q)) = −pq + π²/(3pq) + o(1/pq), so S₁ recovers the Seifert fibre slope pq. 2σ misses it by up to 6.
- **Twist families.** In DJLT's own counterexample families (q full twists on ℓ = 3 or 5 coherent strands), slope − 2σ grows linearly; DJLT proved this is unavoidable. **slope − S₁ stays bounded and converges.**
- **A model explains π·sin θ.** In a local twist-region model, π·sin θ is the only weight on signature jumps that ignores the twist "sawtooth" for every ℓ ≥ 2 and still reads the slope's growth rate ℓ²q exactly.
- **Where it fails.** Twisting along curves with linking number ±1 defeats S₁ as well as 2σ. The census agrees: knots with a short geodesic of linking number ±1 are the one group where S₁ does worse (Welch t = 4.7). For small knots S₁ is better on average but not knot by knot.

**3. Literature.**
- I found no prior statement relating the natural slope to Levine–Tristram signatures away from ω = −1, or to Fourier modes of the signature function (medium-high confidence).
- My other candidates turned out to be known:
  - vol < 2π·log rank HFK is Champanerkar–Kofman–Purcell Question 2.8.
  - Volume tracking log rank of Khovanov homology is Dunfield's observation, reported by Khovanov.

**4. Placement on the ladder: 2.** A PhD in the area would want to study it. Section 6 gives the reasons.

---

## 1. Calibration: the DJLT natural-slope relation

Davies, Juhász, Lackenby and Tomasev (Nature 2021; *G&T*, arXiv:2111.15323) define slope(K) = Re(λ/μ) from the cusp translations. They prove |2σ(K) − slope(K)| ≤ c₁·vol(K)·inj(K)⁻³ (Theorem 1.1).

| Quantity | Value (19,961 hyperbolic knots) |
|---|---|
| corr(slope, σ) | 0.970 |
| Least-squares line | slope = −0.09 + 2.239·σ (R² 0.941) |
| \|slope/2 − σ\|: mean / median / 90% / 99% / max | 0.72 / 0.62 / 1.46 / 2.11 / 2.77 |
| \|slope/2 − σ\| < 1 | 71.6% of knots |
| round(slope/2) = σ exactly | 41.3% |

Deviation against volume:

| Volume | n | mean \|2σ − slope\| | mean \|2σ − slope\| / vol | mean \|S₁ − slope\| |
|---|---|---|---|---|
| 0–8 | 131 | 1.49 | 0.256 | 1.03 |
| 8–12 | 767 | 1.46 | 0.139 | 1.10 |
| 12–16 | 3,288 | 1.47 | 0.103 | 1.09 |
| 16–20 | 6,795 | 1.50 | 0.083 | 1.07 |
| 20–25 | 8,073 | 1.43 | 0.065 | 0.99 |
| 25–40 | 907 | 0.99 | 0.039 | 0.82 |

**Injectivity radius.** I used half the length of the shortest closed geodesic as a proxy for DJLT's inj. DJLT take an infimum over the thick part, which can be smaller. SnapPy's Dirichlet-domain routine failed on 80% of the table, and the fallback (`length_spectrum_alt`) takes up to 14 s per knot. So I have the proxy for two groups: the 2,169 knots where Dirichlet succeeded (a biased subset), and an unbiased random sample of 996 of the 8,546 where it failed.
- max |2σ − slope| / (vol·inj⁻³) = 0.140 (successes), 0.093 (random sample) and 0.146 (held-out 14n).
- DJLT observed 0.234 and conjectured c₁ ≤ 0.3. All three of my values are below that.

How the error depends on inj, in the random sample:

| inj | n | mean \|2σ − slope\| | mean \|S₁ − slope\| |
|---|---|---|---|
| 0.5–1.1 | 596 | 1.19 | 0.91 |
| 0.3–0.5 | 320 | 1.88 | 1.15 |
| 0.2–0.3 | 61 | 1.99 | 1.23 |
| < 0.2 | 18 | 2.32 | 1.27 |

**The 2σ error grows as inj falls, as DJLT's bound allows. The S₁ error grows much less.**

**Verdict: reproduced.** The pipeline sees the real phenomenon, with the right sign and scale and an error that behaves as the theorem says.

**One systematic feature.** The fitted coefficient is about 2.2, not 2. |slope| exceeds 2|σ| by roughly 0.3·|σ|:

| σ | −10 | −8 | −6 | −4 | −2 | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|---|---|---|---|---|
| mean (slope − 2σ) | −3.62 | −2.14 | −1.15 | −0.97 | −0.68 | −0.17 | 0.34 | 1.01 | 2.27 | 3.37 |
| n | 19 | 290 | 1,263 | 2,880 | 4,738 | 5,406 | 3,621 | 1,468 | 266 | 10 |

This bias is what led to the finding in Section 3.

---

## 2. What I explored

| # | Question | Result | Status |
|---|---|---|---|
| a | For non-alternating knots with 2τ ≠ −σ, does the slope follow σ or τ? | n = 604: mean \|slope − 2σ\| = 1.13 against \|slope + 4τ\| = 3.48; joint fit slope = 1.93σ − 0.39τ | consistent with DJLT; nothing new |
| b | What explains the residual slope − 2σ? Correlations with τ, σ+2τ, ε, genus, fibered, L-space, rank, det, CS, Im z, symmetry, crossings | Only σ-proportional bias (corr 0.40 with σ). Nothing from knot Floer homology (corr(residual, σ+2τ) = −0.04). | led to item f |
| c | Scan of knot Floer quantities × geometric quantities on non-alternating knots, centred within each crossing number | log rank HFK against volume: corr 0.95. Against Im(cusp shape): 0.96. log det against volume: 0.78. | known (see below) |
| d | Volume against log rank HFK | max vol / log rank HFK = 4.12 (alternating) and 4.07 (non-alternating), well under 2π. For non-alternating knots, vol / log det reaches 14.96. | CKP Question 2.8; Dunfield/Khovanov for Kh |
| e | Non-alternating knots: log det ~ Im z gives R² 0.73, and volume adds nothing (coefficient 0.002). For alternating knots, volume leads. | real effect | close to Craven–Hughes–Jejjala–Kar (arXiv:2211.01404): det predicts longitude length, "unexplained" |
| f | Does the slope follow some other functional of the Levine–Tristram signature function: σ at other ω, its average, its maximum, Fourier modes? | Yes: the first Fourier mode S₁ (Section 3) | **new as far as I can find** |
| g | Chern–Simons against signature | Weak link: knots with σ < 0 lean toward CS ≈ +0.17 (mod ½), σ > 0 toward −0.2; mean resultant ≈ 0.1, 3–4× noise | real but soft; not pursued |

On (a): the slope follows σ, not τ. τ changes the slope only through its correlation with σ, and the geometry does not see 2τ + σ. That fits DJLT, whose proof runs through σ and Gordon–Litherland.

---

## 3. The candidate: the slope is the first Fourier mode of the signature function

### 3.1 How it was found

Write the signature function as a step function in θ ∈ (0, π), with jumps J_k at the unit-circle roots e^{iθ_k} of Δ_K. Then σ(−1) = Σ J_k, and DJLT's prediction is slope ≈ 2σ = Σ J_k·2: every jump has weight 2.

I let each jump have a weight depending on its position, slope ≈ Σ J_k·w(θ_k), and fitted w by least squares in 10 bins on 19,961 knots:

| θ/π bin | jumps | fitted w | π·sin θ at bin centre | DJLT weight |
|---|---|---|---|---|
| 0.0–0.1 | 232 | **0.68** | 0.49 | 2 |
| 0.1–0.2 | 5,699 | **1.48** | 1.43 | 2 |
| 0.2–0.3 | 5,940 | **2.02** | 2.22 | 2 |
| 0.3–0.4 | 5,140 | **2.47** | 2.80 | 2 |
| 0.4–0.5 | 4,179 | **2.90** | 3.10 | 2 |
| 0.5–0.6 | 2,649 | **3.09** | 3.10 | 2 |
| 0.6–0.7 | 1,230 | **2.86** | 2.80 | 2 |
| 0.7–0.8 | 408 | **2.32** | 2.22 | 2 |
| 0.8–0.9 | 174 | **1.67** | 1.43 | 2 |
| 0.9–1.0 | 32 | **1.10** | 0.49 | 2 |

The whole fit gives R² 0.962 against 0.941 for 2σ. A 4-term sine fit gives w = 3.00·sin θ − 0.19·sin 2θ + 0.05·sin 3θ + 0.10, almost pure sin θ.

The weight is an arch, not a constant. Its average over [0, π] is about 2, which is exactly DJLT's factor. π·sin θ has average 2 and the right shape, and a free multiplier on sin θ gives 3.012.

Integrating by parts, Σ J_k·π sin θ_k = −π∫₀^π σ(θ) cos θ dθ. This is S₁.

**A bug I caught along the way.** My first root finder used sign changes, so it missed **double roots** of Δ on the unit circle. Some knots then had σ ≠ 0 with no roots listed, which is impossible. I replaced it with an Aberth polynomial solver plus scans; every σ(−1) now matches the table on all knots. All numbers here use the fixed code.

### 3.2 In-sample comparison (fixed code)

| Subset | n | mean \|slope−2σ\| → \|slope−S₁\| | RMS | 90th pct | max | S₁ closer / farther / tie |
|---|---|---|---|---|---|---|
| all hyperbolic | 19,961 | 1.44 → **1.03** | 1.78 → 1.29 | 2.92 → 2.12 | 5.54 → 5.47 | 50% / 28% / 22% (64% of non-ties) |
| alternating | 13,729 | 1.58 → 1.05 | 1.93 → 1.32 | 3.18 → 2.17 | 5.54 → 4.47 | 53% closer |
| non-alternating | 6,232 | 1.14 → 0.99 | 1.37 → 1.24 | 2.26 → 2.01 | 4.11 → 5.47 | 44% closer |
| \|σ\| = 0 | 5,406 | 1.26 → 1.14 | | | | mostly ties (4,391 knots have no unit-circle roots, so both predict 0) |
| \|σ\| = 2 | 8,359 | 1.38 → 1.06 | | 2.84 → 2.22 | | 61% closer |
| \|σ\| = 4 | 4,348 | 1.57 → 0.97 | | 3.13 → 1.87 | | 63% closer |
| \|σ\| = 6 | 1,529 | 1.83 → 0.79 | | 3.35 → 1.66 | | 70% closer |
| \|σ\| = 8 | 300 | 2.29 → **0.45** | | 3.76 → 0.96 | 5.54 → 2.11 | 95% closer |
| non-alternating with 2τ ≠ −σ | 604 | 1.13 → 1.19 | | | | **S₁ slightly worse here** |

- R² for slope: 0.941 using 2σ, 0.964 using S₁.
- The best free multiplier a in slope ≈ a·Σ J sin θ is **3.012** (π = 3.142).
- For the 4,391 knots with no unit-circle roots, both predictors are 0 and mean |slope| = 1.17. That is a floor no signature-function invariant can beat.

### 3.3 Held-out tests (no refitting; weight π·sin θ fixed in advance)

| Set | n | mean \|slope−2σ\| → \|slope−S₁\| | RMS | 90th pct | max | S₁ closer | best free multiplier |
|---|---|---|---|---|---|---|---|
| 14-crossing alternating, K14a7036+ every 6th | 2,084 | 1.63 → **1.08** | 2.03 → 1.37 | 3.43 → 2.17 | 5.43 → 4.92 | 54% (68% of non-ties) | 3.02 |
| 14-crossing non-alternating, every 7th K14n | 3,920 | 1.19 → **1.05** | 1.45 → 1.32 | 2.33 → 2.16 | 4.45 → 5.34 | 45% (57% of non-ties) | 2.92 |
| Random braids, 3–6 strands, 80% positive letters | 600 | 2.22 → **0.54** | 2.52 → 0.70 | 3.82 → 1.11 | 6.74 → 2.52 | 90% (91% of non-ties) | 3.29 |
| Random diagrams, 25–70 crossings (spherogram; mean 39 crossings, mean volume 63) | 359 | 1.89 → **1.69** | 2.43 → 2.09 | 4.19 → 3.47 | 7.73 → 6.09 | 49% (52% of non-ties) | 3.00 |

**The honest reading.**
- S₁ is decisively better when |σ| is large: braids, twist families, torus knots.
- For typical small census knots, S₁ cuts the mean and the large errors. Knot by knot, it is closer only about half the time.
- On large random diagrams the gain is modest, about 10%, and S₁ wins only 52% of non-ties.
- In all five populations, the best free multiplier on Σ J·sin θ lands at 2.9–3.0 (3.3 for braids), close to π. So the shape of the weight is stable even where the gain is small.

### 3.4 Torus knots (exact)

Litherland's description of the torus-knot signature function gives a closed form:

S₁(T(p,q)) = −2π · Σ_{1≤i<p, 1≤j<q, i/p + j/q > 1} sin(2π(i/p + j/q)).

I checked it against the Seifert-matrix computation for 7 pairs.
- For T(2,q) it simplifies to **S₁ = −π·cot(π/(2q))**. The trefoil gives −π√3.
- Numerically, pq·(S₁ + pq) → π²/3 to 5 digits:

| (p,q) | (2,3) | (3,4) | (5,7) | (11,13) | (23,40) | (50,51) | π²/3 |
|---|---|---|---|---|---|---|---|
| pq·(S₁+pq) | 3.352 | 3.305 | 3.292 | 3.28997 | 3.28987 | 3.28987 | 3.28987 |

So **S₁(T(p,q)) = −pq + π²/(3pq) + o(1/pq)**. That is the Seifert fibre slope, which is the reducible surgery slope; the lens-space slopes pq ± 1 sit beside it. By contrast, 2σ(T(p,q)) − (−pq) ranges over −4…+6 in the same table. Torus knots are not hyperbolic, but the fibre slope is the one distinguished slope on their cusp. S₁ finds it.

### 3.5 Twist families: where 2σ provably fails

DJLT Theorem 1.8: inserting q full twists on ℓ coherently oriented strands gives slope ≈ −ℓ²q but σ ≈ −(ℓ² − [ℓ odd])q/2. So for odd ℓ, slope − 2σ ≈ −q diverges. Their Corollary 5.1 uses this with ℓ = 3 to show the inj⁻³ factor cannot be dropped. I built such families: q full twists inserted into random hyperbolic braids (`lfam.py`), and 1/q Dehn filling on an unknotted component of census links (`l1fam.py`, diagrams recovered with `exterior_to_link`).

| Family | slope − 2σ as q grows | slope − S₁ as q grows |
|---|---|---|
| ℓ = 3, braid A, q = 0…10 (slope reaches −94) | −1.6, −3.0, −2.2, −3.1, …, **−10.19** (diverges) | −1.0, −0.57, −0.23, −0.16, …, **−0.109** (converges) |
| ℓ = 3, braid B, q = 0…10 | +2.0 … **−8.61** (diverges) | … +0.28, 0.24, **0.23** |
| ℓ = 3, 1/q filling on L12a1230, q = 1…6 | 1.52, 2.35, 3.32, 4.31, 5.30, **6.30** | −0.14, 0.649, 0.660, 0.657, 0.654, **0.651** |
| same link, q = −1…−5 | −0.43, −1.64, −2.68, −3.69, **−4.70** | 0.52, 0.30, 0.40, 0.46, **0.49** (converging) |
| ℓ = 5, braid, q = 1…5 (slope −125) | −0.8, −1.6, −2.6, −3.6, **−4.57** | 1.14, 0.63, 0.56, 0.53, **0.54** |
| ℓ = 2, braid, q = 3…14 | → **−3.00** (bounded) | → **−0.71** (bounded) |
| ℓ = 4, braid, q = 1…7 | → **−0.30** (bounded) | → **+0.75** (bounded; 2σ closer here) |
| ℓ = 2, P(−2,3,·)-type braid + σ₁^m, m = 8…40 | → −3.11 | → −0.32 |
| ℓ = 2, mixed-sign braid + σ₁^m, m = 1…41 (slope −91) | → −3.15 | 0.79, 0.34, 0.09, 0.03 … **0.09** (slow drift) |
| ℓ = 1, 1/q filling on L12a1231, q = 1…6 | 1.25, 6.24, 3.23, 8.23, 5.23, 10.23 (diverges at rate 1; 2σ alternates 4, 0) | −0.88, 3.40, 4.78, 4.89, 5.39, 5.74 (keeps growing, ≈ +0.3 per twist from q = 3) (**S₁ fails**) |

### 3.6 Why π·sin θ: a mechanism

Write ω = e^{2πix}. In the local model of q full twists on ℓ coherent strands, the signature function picks up

σ(x) ≈ −2q · ( ℓ²·x(1−x) − {ℓx}(1−{ℓx}) ).

This is the torus knot T(ℓ, ℓq+1) asymptotically. The literature agent derived it; I re-checked the two integrals below and the value at x = ½ against DJLT Theorem 1.8. The second term has period 1/ℓ.

- **Parabola term.** ∫₀¹ x(1−x)·cos(2πx) dx = −1/(2π²), so the S₁ functional gives exactly −ℓ²q from it. That is the slope's growth rate.
- **Sawtooth term.** It contains only frequencies that are multiples of ℓ. So it is orthogonal to cos 2πx for every ℓ ≥ 2, and S₁ ignores it.
- **σ(−1)** evaluates the sawtooth at x = ½, which gives the [ℓ odd] defect.
- **The average signature** sees the sawtooth's non-zero mean, which gives the (ℓ² − 1)/3 of torus-knot ρ-invariants.

**Uniqueness in the model.** A jump-weight w(θ) acts on σ as −∫σ·w′. To kill all period-2π/ℓ functions for every ℓ ≥ 2, w′ may contain only frequency 0 and frequency 1. Frequency 0 is excluded because the sawtooth has non-zero mean. So w ∝ sin θ, and the parabola fixes the constant at π.

**The fit found the weight before I knew this argument.**

**ℓ = 1 is the exception.** The model term ℓ²x(1−x) − {ℓx}(1−{ℓx}) vanishes identically at ℓ = 1. In the model, twisting along a curve with linking number ±1 moves the slope by q while leaving the signature function bounded. So no signature-function invariant should track it.

In the actual ℓ = 1 family the curve meets three strands (+, +, −), which goes beyond the simple model. There S₁ does drift, by about 0.7 per twist against the slope's 1, so the gap still grows, by about 0.3 per twist. The precise rate is open. Either way, S₁ fails there.

---

## 4. The conjecture

**Definition.** For a knot K, S₁(K) := −π ∫₀^π σ_K(e^{iθ}) cos θ dθ = π · Σ_{0<θ<π} J_K(θ) sin θ.

S₁ is a homomorphism from the concordance group to ℝ: Levine–Tristram signatures are concordance invariants off a measure-zero set of ω (Nagel–Powell). It is odd under mirroring.

**Conjecture A (twist families).** Let K ∪ C be a hyperbolic link with C unknotted and |lk(K, C)| = ℓ ≥ 2. Let K_q be the image of K after 1/q surgery on C. Then **slope(K_q) − S₁(K_q) converges as q → ±∞**. For odd ℓ, slope(K_q) − 2σ(K_q) diverges linearly; that half is DJLT Theorem 1.8. The statement is false for ℓ = 1.

**Conjecture B (DJLT with S₁; only linking-number-±1 geodesics need inj).** For each ε > 0 there is a constant C(ε) with the following property. If a hyperbolic knot K has no closed geodesic γ of length < ε with lk(γ, K) = ±1, then

> |slope(K) − S₁(K)| ≤ C(ε) · vol(K).

There is no inj⁻³ factor. Short geodesics with |lk| ≥ 2 or lk = 0 are allowed.

This is the S₁-analogue of DJLT Theorem 1.3. In DJLT, σ needs a correction from every short geodesic with **odd** linking number, through the torus-knot defect κ(p,q) = −σ(T(p,q)) − pq/2. With S₁, the corresponding torus-knot defect S₁(T(p,q)) + pq = π²/(3pq) + o(1) vanishes for p ≥ 2. Only p = 1 survives, where T(1,q) is the unknot, S₁ = 0 and the defect is about q. So I would expect a full version with an explicit correction ≈ ±tw(γ) for each short lk = ±1 geodesic. Conjecture A is the twist-family case of B.

**Statement C (empirical).** E|slope − S₁| < E|slope − 2σ| on every population tested:
- 1.03 against 1.44 in-sample;
- 1.05 against 1.19 (14n) and 1.08 against 1.63 (14a) held out;
- 0.54 against 2.22 on braids;
- 1.69 against 1.89 on random 25–70-crossing diagrams.

The gap grows with |σ|.

**Evidence for A:** eight twist families.
- ℓ = 3: two braids, plus one Dehn filling twisted in both directions;
- ℓ = 5: one braid;
- ℓ = 2: three braids;
- ℓ = 4: one braid.

In every one, slope − S₁ settles to a constant between −0.71 and +0.75. For ℓ = 3 and 5, slope − 2σ diverges linearly. The torus-knot identity is the non-hyperbolic version of the same thing.

The families are small: q ≤ 14, slopes up to about 125. I have no proof.

**Evidence for B (partial).** It is the natural repair given A, the torus identity and the ℓ = 1 failure. I also ran a direct census test (`geolk.py`, `geolk_test.py`):
- I took every knot with a known systole < 0.6: 327 in the table and 164 held-out 14-crossing knots.
- I listed its closed geodesics of length < 0.5 and computed each one's linking number with K. To do that I abelianised π₁ and normalised so the meridian maps to 1; the longitude correctly maps to 0.

| Short-geodesic class | n | mean \|slope − 2σ\| | mean \|slope − S₁\| | \|slope − S₁\| > 3 |
|---|---|---|---|---|
| some short geodesic has lk = ±1 | 17 | 1.12 | **2.13** | 18% |
| odd \|lk\| ≥ 3, none with ±1 | 9 | 0.86 | 0.55 | 0% |
| only even lk (incl. 0) | 295 | 2.13 | 1.20 | 4% |
| no geodesic < 0.5 | 170 | 2.01 | 0.93 | 1% |

- The lk = ±1 class is the only one where S₁ loses to 2σ. S₁'s error there is about double its error elsewhere: 2.13 ± 0.89 against 1.09 ± 0.83, Welch t = 4.7 with n = 17. For 2σ the lk = ±1 class is, if anything, better (1.12 against 2.07). So the S₁ effect is specific to S₁. This is exactly what B predicts.
- The mirror prediction, that odd |lk| ≥ 3 geodesics hurt 2σ, is **not** visible. There are only 9 such knots, with little twisting.
- With a cutoff of 0.35 the picture is the same: lk = ±1 gives 2.09 against 0.44–1.12 for the other classes, but n = 8.

### Literature check

A web-search agent read the full text where available; I spot-checked the key claims.
- **DJLT (G&T, arXiv:2111.15323):** no mention of Levine–Tristram signatures or other ω. The proof builds a spanning surface whose boundary slope is the even integer nearest the slope, then applies Gordon–Litherland. That argument works only at ω = −1, so it does not extend as written.
- **Papers citing DJLT** (Semantic Scholar and OpenAlex lists, arXiv full-text search for "natural slope"): nothing on other ω or Fourier modes.
  - Craven–Hughes–Jejjala–Kar (arXiv:2211.01404) has no Levine–Tristram content.
  - Dunfield–Gong (arXiv:2512.21825) mention DJLT but "do not know a direct connection" to their volume plots.
- **Nearest ideas:**
  - Degtyarev–Florens–Lecuona (arXiv:1802.01836) define a "slope" correction term in signature formulas for U(1) characters.
  - Benard–Florens–Rodau (arXiv:2103.14151) extend it to SL(2,ℂ), where it equals the cusp modulus at the parabolic representation.
  - DJLT cite both and say they do not seem directly related to the natural slope. This is the most plausible route to a proof of Conjecture B, and the place a specialist should look first.
- **Fourier transforms of the signature function** were computed for iterated torus knots (Borodzik, arXiv:0906.3660), with no hyperbolic geometry involved.
- **Verdict:** not found in the literature (medium-high confidence). The mechanism in 3.6 is short enough that an expert could have noticed it privately.

---

## 5. Other candidate patterns (weaker or known)

1. **log rank HFK against volume** for non-alternating knots: correlation 0.949, against 0.746 for log det. max vol/log rank HFK = 4.07 (4.12 for alternating) < 2π. Known: Champanerkar–Kofman–Purcell Conjecture 1.14 (Khovanov), with the HFK version their Question 2.8 (arXiv:1411.7915, 1506.05841). My data are consistent with the inequality, with a wide margin.
2. **Non-alternating knots: det is explained by cusp shape, not volume.** log det ~ Im z gives R² 0.73, and adding volume gives a coefficient of 0.002. For alternating knots, volume dominates. This is related to Craven et al.'s unexplained "det predicts longitude length". It may be a small new observation; I did not dig in.
3. **Chern–Simons against sign of σ:** a weak (R ≈ 0.1) but consistent tilt, flipping with sign σ. It is soft and unexplained.
4. **The slope ignores τ.** Where 2τ ≠ −σ, slope − 2σ does not correlate with 2τ + σ.

---

## 6. Placement on the ladder

**My placement: 2.** A PhD in the area would want to study it. It is not yet 3.

**For:**
- It is a clean, explicit, falsifiable refinement of a Nature/G&T result. It comes with a formula (−π² × the first Fourier coefficient of the signature function) that the data picked out before I had a reason for it.
- It removes, in examples, the exact obstruction DJLT used to show their inj⁻³ factor is needed (Corollary 5.1).
- It comes with a mechanism (the twist model plus a uniqueness argument) and an exact torus-knot identity, S₁ = −pq + π²/(3pq) + o.
- It points at a specific gap: the Gordon–Litherland proof only works at ω = −1. Proving Conjecture A or B would need a new idea, perhaps via the U(1)/SL(2,ℂ) slopes of Degtyarev–Florens–Lecuona and Benard–Florens–Rodau. That kind of problem draws a specialist.

**Against (why not 3):**
- Nothing is proved. Even the torus asymptotic is numerical, apart from T(2,q).
- For ordinary small knots the gain is about 10–35% in mean error, and S₁ beats 2σ on only about half of them.
- Conjecture B rests on the twist families plus one census test with only 17 lk = ±1 knots. Its exact form (C(ε)·vol, no inj factor) is my extrapolation from the model.
- An expert in Levine–Tristram signatures might find the twist-model argument routine once it is pointed out.

**Why not 0–1:** I could not find it in the literature, and the twist-family data show a genuinely different behaviour from 2σ, not a re-fit.

## 7. What would make it stronger

1. **Prove the torus identity** S₁(T(p,q)) = −pq + π²/(3pq) + O((pq)⁻³) from Litherland's formula with Euler–Maclaurin or Dedekind sums. Then prove Conjecture A for twisted torus knots, where everything is explicit.
2. **Extend the geodesic test of Conjecture B** beyond 491 knots and 17 lk = ±1 cases. It needs faster systoles: `length_spectrum_alt` takes 1–14 s per knot, and the Dirichlet method fails on 80% of knots. Then fit the correction term for lk = ±1 geodesics (against the twisting parameter of the drilled curve).
3. **Scale up:** all 46,972 fourteen-crossing knots, plus 15–16-crossing tables from KnotInfo or Regina. That needs a data download the author would have to approve.
4. **Second Fourier mode.** The free fit also wants a small −0.18·sin 2θ term. Check whether the residual is a geometric quantity (cusp-shape imaginary part, CS) times a higher mode.
5. **Exceptional surgeries:** check whether −S₁ predicts the centre of the exceptional-surgery window, especially lens-space slopes of Berge knots, better than −2σ does.
6. **Get a specialist's opinion** (Lackenby, Juhász, Florens, Borodzik) on whether Conjecture B is natural or already folklore.

---

## Files

All in `pilots/knots_work/`.

- `kload.py`: loader (σ in standard sign) and plain-Python statistics.
- `calib.py`, `calib_inj.py`, `calib_inj2.py`: DJLT calibration. `inj.py`, `inj_alt.py`: systoles.
- `tau_vs_sig.py`, `resid.py`, `resid2.py`, `scan.py`, `rankgeo.py`, `cs.py`: the exploration.
- `ltsig.py`: Hermitian signature with Bunch–Kaufman pivoting, and Levine–Tristram σ(θ). `roots2.py`: robust unit-circle roots of Δ (Aberth solver plus scans). `ltfix.py`: recomputes signature functions.
- `wfit.py`, `wfit2.py`, `lt_fit.py`: weight-function fits.
- `heldout.py`, `hotest.py`, `hotest2.py`, `ties.py`: held-out generation and tests.
- `geolk.py`, `geolk_test.py`: linking numbers of short geodesics with K (test of Conjecture B).
- `torus.py`: torus-knot check. `lfam.py`, `l1fam.py`, `twist.py`: twist families.
- `final_numbers.py`: every in-sample number in this report.
- Data:
  - `lt_table_fixed.jsonl`: table plus signature functions.
  - `ho_k14a_fixed.jsonl`, `ho_k14n_fixed.jsonl`, `ho_braid_fixed.jsonl`, `ho_random2.jsonl`: held-out sets.
  - `inj.jsonl`, `inj_alt.jsonl`: systoles.
  - `geolk.jsonl`, `geolk_h.jsonl`: short geodesics with their linking numbers.
  - `lfam*.out`, `l1fam.out`, `l3fill.out`: twist-family runs.
