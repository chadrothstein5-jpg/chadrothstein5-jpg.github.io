# Pattern counts of modular multiplication are Dedekind sums, up to length four

Capstone run (Fable). Code and checks: `pilots/capstone-fable/` (`thmC.py`, `verify.py`, `verify2.py`, `ring.py`,
`heldout.py`, `k4formula.py`, `predictions.txt`). Working notes: `notes.md`.

## 0. Statement for blind judges (one paragraph)

For coprime a, n let π_a be the permutation x ↦ ax mod n of {1,…,n−1}, and let N_σ(a,n) be the number of
occurrences of the pattern σ ∈ S_k in π_a. Classically N_21 is an affine function of the Dedekind sum s(a,n).
We study all patterns. **Proved:** (T1) N_σ is constant on the orbits of a cyclic group Z_{k+1} acting on S_k
("toric invariance"), so only 3 of the 6 three-point counts and 8 of the 24 four-point counts are independent;
(T2) the counts refined by descent number are the coefficients [u^n v^{(d+1)n}] of Q^{k+1}, where
Q = Σ u^x v^{ax mod n}; (T3) closed formulas for all six three-point patterns:
N_123 − N_321 = 2n(n−3)·s and N_123 + N_321 = 5n²·S₂₂ + 12n·s² + (n−1)(n−2)(n²−6n−4)/(48n), with
S₂₂ = Σ((x/n))²((ax/n))², and the other four counts equal; (T4, T5) two structural expansions for general k.
**Conjectured, with exact computational evidence and a passed pre-registered held-out test:** every four-point
count is a polynomial in classical generalized Dedekind sums (an explicit formula for N_1234 is given and checked
on all 1092 coprime pairs with n ≤ 60), whereas five-point counts are not: they require exactly one new function,
the fourth moment B₄ of the additively twisted Dedekind sum. Later rounds **prove, for every n, an explicit formula for N_1234** (section 10.2 with section 15) and exact
formulas for seven of the eight four-point class combinations (section 13). The key step is a new exact
reciprocity law, n·E(a,n) + a·E(n,a) = 0, for a double Dedekind-type sum, proved by a "carry calculus" on
Z_n × Z_a and closed by Euclid's algorithm (section 15); it also gives an n-independent relation calculus for the new "double
Dedekind sums", with upper bounds through weight 18 and exact counts through weight 16. We place the result at
**rung 3**; the argument is in section 9. It is not rung 4.

## 1. Direction and why

Shortlist and literature checks are in `notes.md`. The first candidate (the Schensted shape of x ↦ ax mod n via
continued fractions) turned out to be published (Liechty and Petersen, 2021), so it was dropped at once. The chosen
direction keeps the same object but asks a question for which nothing was found: the full pattern-count vector of
π_a as an arithmetic function of a/n. It was chosen because it has the shape of a two-field connection.
Permutation patterns and quasirandomness sit on one side, Dedekind sums and lattice-point sums on the other, and
the length-2 case (inversions and s(a,n)) is a classical theorem that nobody seems to have continued.

## 2. Setup

Throughout n ≥ 2, gcd(a,n) = 1, and residues are taken in {0,…,n−1}.

- L = {(x, ax mod n) : x ∈ Z_n}, a subgroup of Z_n × Z_n; P = L \ {(0,0)} is the graph of π_a.
- For p, q in the box [0,n)², p < q means strictly smaller in both coordinates.
- h(x) = x/n − 1/2 for x ≢ 0, h(0) = 0 (the sawtooth ((x/n))); g(x) = h(ax); F = h·g.
- s = Σ_x F(x), the Dedekind sum s(a,n). S₂₂ = Σ_x h(x)²g(x)². H₂ = Σ_x h(x)² = (n−1)(n−2)/(12n).
- Ω_r = {z ∈ (Z_n \ 0)^r : z_1 + … + z_r ≡ 0}. For z ∈ Ω_r put U(z) = Σ h(z_i), V(z) = Σ g(z_i).
- N_r(c) = #{z ∈ (Z_n \ 0)^r : Σ z_i ≡ c} = ((n−1)^r − (−1)^r)/n + (−1)^r·[c ≡ 0].
  (Induction on r from N_r(c) = (n−1)^{r−1} − N_{r−1}(c).) So N_1(c) = 1 − [c≡0], N_2(c) = n − 2 + [c≡0],
  N_3(c) = n² − 3n + 3 − [c≡0].

Trivial symmetries: N_σ(a⁻¹,n) = N_{σ⁻¹}(a,n); N_σ(−a,n) = N_{reverse σ}(a,n).

## 3. Theorems and proofs

### T1 (toric invariance)

For σ ∈ S_k write the word w = (0, σ_1, …, σ_k) over Z_{k+1}. Rotate it one place to (σ_1, …, σ_k, 0), subtract
σ_1 from every letter mod k+1, and delete the leading 0. Call the resulting permutation τ(σ) ∈ S_k. Then τ has
order dividing k+1 and

**N_σ(a,n) = N_{τ(σ)}(a,n) for all coprime a, n.**

*Proof.* Let S = {p_1, …, p_k} ⊂ P, listed by increasing first coordinate. Put
φ(S) = {p_2 − p_1, …, p_k − p_1, −p_1}, differences taken in Z_n × Z_n. Since L is a group and the p_i are
distinct and non-zero, φ(S) is a k-subset of P. The first coordinates of φ(S), in the listed order, are
x_2 − x_1 < … < x_k − x_1 < n − x_1, so the listed order is the position order. The second coordinates are
(y_i − y_1) mod n and (−y_1) mod n, which is the cyclic relabelling of the values that sends y_1 to 0. So the
pattern of φ(S) is τ(pattern of S). The map φ is a bijection on k-subsets of P: its inverse subtracts the element
with the largest first coordinate. ∎

For k = 3 the orbits are {123}, {321}, {132, 213, 312, 231}. For k = 4 there are 8 orbits (four fixed points
1234, 4321, 2413, 3142, and four orbits of size 5). In general the number of orbits is the number of toric
classes of S_{k+1}. Brute-force check: `verify.py`, 250 pairs (a,n), k = 3, 4, 5, no failures.

### T2 (winding formula)

Let Q(u,v) = Σ_{x=1}^{n−1} u^x v^{ax mod n}. For 0 ≤ d ≤ k−1,

**Σ_{σ ∈ S_k, des(σ) = d} N_σ(a,n) = [u^n v^{(d+1)n}] Q(u,v)^{k+1}.**

*Proof.* Given S = {p_1 < … < p_k} by position, put p_0 = (0,0) and define steps m_i = p_{i+1} − p_i in
Z_n × Z_n for 0 ≤ i < k, and m_k = −p_k. Each step is a non-zero element of L, so lies in P. Read as integer
vectors in (0,n)², the first coordinates are x_{i+1} − x_i and n − x_k, with sum exactly n. The second coordinates
are y_{i+1} − y_i + n·[y_{i+1} < y_i] and n − y_k, with sum n(1 + des). Conversely a (k+1)-tuple from P whose first
coordinates sum to n has partial sums that are k distinct points of P in increasing position. The coefficient
counts these tuples. ∎

For k ≤ 3 the descent classes coincide with the toric classes, so T1 and T2 together determine every count.
Check: `verify.py`, same 250 pairs, no failures.

### T3 (all three-point patterns)

**For all coprime a, n:**

- **N_123 − N_321 = 2n(n−3)·s(a,n).**
- **N_123 + N_321 = 5n²·S₂₂ + 12n·s² + (n−1)(n−2)(n²−6n−4)/(48n).**
- **N_132 = N_213 = N_231 = N_312 = ( C(n−1,3) − N_123 − N_321 ) / 4.**

*Proof.* The third line is T1 plus the total count. For the rest use T2 with k = 3: tuples z ∈ Ω_4 of first
coordinates, with U(z) = (Σ x_i)/n − 2 and V(z) = (Σ y_i)/n − 2, both in {−1, 0, 1}. Then N_123 = #{U = −1, V = −1}
and N_321 = #{U = −1, V = 1}. The map z ↦ −z preserves Ω_4 and sends (U,V) to (−U,−V). Since
[U = −1] = (U² − U)/2 on {−1,0,1},

N_123 + N_321 = Σ_{Ω_4} (U² − U)V²/2 = ½ Σ_{Ω_4} U²V²,  N_123 − N_321 = −Σ_{Ω_4} (U² − U)V/2 = ½ Σ_{Ω_4} UV,

the odd terms vanishing by the symmetry.

*Reduction rule.* If φ_1, …, φ_r (r ≤ 3) are functions on Z_n \ 0 placed on distinct coordinates of Ω_4, then
Σ_{Ω_4} Π φ_i(z_i) = Σ_{z_1..z_r} Π φ_i(z_i) · N_{4−r}(−Σ z_i). We use Σh = Σg = 0, Σg² = H₂, and that h, g
are odd, so F is even.

*First formula.* Σ UV = Σ_{i,l} Σ h(z_i)g(z_l). For i = l (4 terms): (n² − 3n + 3)·s. For i ≠ l (12 terms):
(n−2)·0·0 + Σ_z h(z)g(−z) = −s. Total 4n(n−3)s.

*Two lemmas.* (L1) If z_1 + z_2 + z_3 ≡ 0 with all z_i ≢ 0, then h_1 + h_2 + h_3 = ±1/2, because the integer
representatives in (0,n) sum to n or 2n. Hence h_1h_2 + h_2h_3 + h_3h_1 = 1/8 − (h_1² + h_2² + h_3²)/2, and the
same for g. (L2) For c ≢ 0 put (h∗h)(c) = Σ_{z ≢ 0, c} h(z)h(c−z). Apply L1 to (z, c−z, −c) and sum over z, using
Σ_{z≢0,c} h(z) = −h(c) twice: (h∗h)(c) = E − (n/2)h(c)², with E = (n−2)/8 − H₂. Likewise (g∗g)(c) = E − (n/2)g(c)².
Also (h∗h)(0) = (g∗g)(0) = −H₂.

*Second formula.* Expand U²V² = Σ h_i h_j g_l g_m over the 256 index choices, by coincidence type:

| type | number | value of Σ over Ω_4 |
|---|---|---|
| h_i²g_i² | 4 | (n²−3n+3)·S₂₂ |
| h_i²g_l², i≠l | 12 | (n−2)H₂² + S₂₂ |
| h_i²g_ig_m and h_ih_jg_i², one index shared | 48 | −S₂₂ |
| h_i²g_lg_m and h_lh_mg_i², all distinct | 48 | −(E·H₂ − (n/2)S₂₂) |
| h_ih_jg_ig_j | 24 | (n−2)s² + S₂₂ |
| h_ih_jg_ig_m, exactly one index shared | 96 | −Z |
| h_ih_jg_lg_m, all four distinct | 24 | H₂² + (n−1)E² − nE·H₂ + (n²/4)S₂₂ |

Rows 1 to 3 and 5 are the reduction rule with r ≤ 2. Row 4 is the rule with r = 3 followed by L2. Row 7 is
Σ_c (h∗h)(c)(g∗g)(−c) with L2. In row 6, Z = Σ_{Ω_3} F(z_1)h(z_2)g(z_3). To evaluate Z, expand
Σ_{Ω_3} (Σ_{i≠j} h_ih_j)(Σ_{l≠m} g_lg_m): the 12 terms with {i,j} = {l,m} each give s² − S₂₂, the other 24 each
give Z. By L1 the left side is 4·Σ_{Ω_3} (1/8 − p_h/2)(1/8 − p_g/2), with p the sum of squares, and
Σ_{Ω_3} of this product equals (n−1)(n−2)/64 − (3/8)(n−2)H₂ + (3/4)(n−2)S₂₂ + (3/2)(H₂² − S₂₂).
So 24Z = 4·(that) − 12(s² − S₂₂). Summing the table with H₂ = (n−1)(n−2)/(12n) gives the stated formula
(symbolic assembly in `thmC.py`). ∎

Brute-force check: `thmC.py`, every coprime pair with n < 40, all three lines, no failures. Rows 1 to 6 of the
table were also checked one by one in a single case, n = 11, a = 3 (`dbg.py`).

### T4 (necklace expansion, general k)

For z ∈ Ω_{k+1}, U and V take values in {j − (k+1)/2 : j = 1..k}. Let ℓ_d be the Lagrange polynomial of degree
k−1 that is 1 at d + 1 − (k+1)/2 and 0 at the other values. By T2,

**Σ_{des σ = d} N_σ = Σ_{z ∈ Ω_{k+1}} ℓ_0(U(z))·ℓ_d(V(z)).**

Hence every descent-refined count is a rational combination of "necklace sums"
Σ_{Ω_{k+1}} Π_i h(z_i)^{α_i} g(z_i)^{β_i} with Σα_i ≤ k−1 and Σβ_i ≤ k−1. This is immediate from T2, and it is the
source of the weight bound 2(k−1) used in section 5.

### T5 (node decomposition and the one-point function)

Let A(p) = #{q ∈ P : q < p} for p ∈ P. Then for every m ≥ 1

**N_{12…(2m−1)} = Σ Π_{i=1}^m A(d_i), summed over (d_1,…,d_m) ∈ P^m with d_1 + … + d_m = (n,n) as integer vectors,**

and N_{12…(2m)} is the same sum over m+1 steps with one weight A replaced by 1.

*Proof.* In an increasing chain c_1 < … < c_{2m−1} take the even-indexed points as nodes. Consecutive nodes
(with (0,0) and (n,n) added) differ by a vector d with both coordinates in (0,n) that lies in L, so d ∈ P. The
number of points of P strictly between two nodes is A(d), because translation by a node maps L to L. ∎

**One-point formula.** With R(x) = Σ_{u ≢ 0, x} h(u)g(x−u) (a Dedekind-Rademacher sum with a shift),
A(x, ax mod n) = n·F(x) + (n/2)(h(x) + g(x)) + (n−2)/4 + 2s + 2R(x).

*Proof.* For distinct y, y′ in [0,n): [y′ < y] = 1/2 + (y − y′)/n − (((y − y′)/n)). Sum over x′ = 1..x−1, and
write the indicator [0 < u < x] in the same way; the two partial sums of g collapse to −g(x)/2 − s − R(x). ∎

Both statements are checked in `verify2.py` (338 pairs, m = 2 and 3, no failures). Summing the one-point formula
over x recovers the classical inv(π_a) = (n−1)(n−2)/4 − 3n·s.

### T6 (an identity for every permutation)

For any permutation of m points let κ_j = (number of points concordant with j) − (number discordant). Then
**#monotone triples = C(m,3)/4 + ( Σ_j κ_j² − m(m−1) ) / 8.**

*Proof.* Let c_ij = ±1 be the concordance sign. A triple is monotone exactly when its three signs agree, so its
indicator is (1 + c_ij c_jk + c_ij c_ik + c_ik c_jk)/4. Each product shares one index; summing over the shared
index j gives ½(κ_j² − (m−1)). ∎ (Checked on 300 random permutations.) For π_a, κ is four times the local
discrepancy of the lattice plus an explicit product, so T3 is also a statement about the L² discrepancy of a
rank-one lattice sampled at its own points.

## 4. Corollaries

- **C1 (balance criterion).** For n ≥ 4, N_123(a,n) = N_321(a,n) if and only if a² ≡ −1 (mod n). This is T3 with
  the classical fact that s(a,n) = 0 exactly when a² + 1 ≡ 0 (mod n) (Rademacher and Grosswald).
- **C2 (a congruence for Dedekind-type sums).** Since N_132 is an integer,
  C(n−1,3) − 5n²S₂₂ − 12n·s² − (n−1)(n−2)(n²−6n−4)/(48n) is a non-negative multiple of 4 for all coprime a, n.
- **C3 (limit law).** By T3 and Vardi's theorem that s(a,n)/log n has a limiting Cauchy law over coprime pairs,
  (N_123 − N_321)/(n² log n) has a limiting Cauchy law. A uniformly random permutation has fluctuations of order
  n^{5/2} in the same quantity. (Vardi's theorem is cited from memory; the scale constant should be read from the
  source.)
- **C4 (no exactly balanced lattice permutation found).** π_a has all six three-point counts equal if and only if
  a² ≡ −1 and 45·Σ(2x−n)²(2y−n)² + 3n(n−1)(n−2)(n²−6n−4) = 8n²(n−1)(n−2)(n−3). A search of all n ≤ 20000 found
  none (`sym3.py`).

## 5. Computational results and conjectures

Let s_ij(a,n) = Σ_{x=0}^{n−1} B_i(x/n)·B_j((ax mod n)/n), with the convention B_1(0) := 0. These are the
generalized Dedekind sums of Apostol and Carlitz; s_11 = s. "Weight" of a monomial is the sum of all indices.

**Method.** For a fixed n, treat each quantity as a vector indexed by the residues a coprime to n, and test
membership in a span by exact rational arithmetic reduced modulo the prime 2^61 − 1 (`ring.py`). A negative answer
with full column rank is a proof of non-membership over Q for that n. A positive answer is exact modulo that
prime, and for n = 47 and 61 it was confirmed in floating point to 10⁻⁹.

**Findings.** (Item 1 was run for all 24 patterns at n = 47 and 61, and for N_1234 alone at n = 73 and 127.
Items 2 to 4 were run at n = 127, and B₃ also at n = 73.)

1. Each of the 24 four-point counts lies in the span of the 15 monomials of weight ≤ 6.
2. N_12345 does not lie in the span of the 37 monomials of weight ≤ 8 (proved for n = 127).
3. N_12345 does lie in that span after adding the single function
   B₄(a,n) = Σ_{x+y+z+w ≡ 0} F(x)F(y)F(z)F(w) = (1/n)Σ_t F̂(t)⁴, the fourth moment of the additively twisted
   Dedekind sum F̂(t) = Σ_x ((x/n))((ax/n))e(tx/n).
4. The third moment B₃ lies in the weight-6 span. Three other weight-8 necklace sums are congruent to multiples of
   B₄ modulo the weight-8 span, so at this weight there is one new function, not several.

**Pre-registered held-out test.** Statements 1 to 4 were frozen for the untouched moduli n = 131 and n = 128 in
`predictions.txt` (SHA-256 `6b30e41abf0db96d7b2aa25b998dae61acebd13e8d909266e6f644f163e2de34`) before any
computation for those moduli. All four held for both (`heldout.py`).

**Conjecture A (explicit).** For all coprime a, n:

N_1234 = (n−10)(n⁴−10n³+10n−6)/(576n) + 5(2n⁴−18n³+17n²−6)/(72n)·s + (5n(n−3)/2)·s² + 10n·s³
 + (5n²(n−10)/16)·s₂₂ + (25n²/2)·s·s₂₂ + (5n(n²−10)/36)·(s₁₃ + s₃₁).

The coefficients were fitted on 10 moduli, confirmed on 2 more, and the formula was then verified exactly on all
1092 coprime pairs with 6 ≤ n ≤ 60, composite n included (`k4formula.py`). N_4321 follows by a ↦ −a.

**Conjecture B (collapse at length four).** For every σ ∈ S_4, N_σ(a,n) is a polynomial in the s_ij of weight ≤ 6
with coefficients in Q[n, 1/n].

**Conjecture C (first new invariant at length five).** N_12345 = c(n)·B₄ + (a polynomial of weight ≤ 8 in the
s_ij) with c(n) ≠ 0, and B₄ is not such a polynomial.

A proof of A would follow from T4 once every necklace sum of bidegree ≤ (3,3) on Ω_5 is reduced; the obstacle is
a proof that B₃ and a few mixed sums reduce, which the data say they do.

## 6. Known / new check

| item | status |
|---|---|
| inversions of π_a and s(a,n); sign and the Jacobi symbol | known (Dedekind, Zolotarev, Meyer, Rademacher) |
| Schensted shape of π_a | known (Liechty and Petersen 2021; Boyd and Steele 1979) |
| quasirandomness of arithmetic permutations, qualitative | known (Cooper 2004) |
| T1 toric invariance of pattern counts of π_a | not found in the literature searched; short proof |
| T2 winding formula | not found; short proof |
| T3 closed formulas for three-point patterns | not found |
| T4, T5, one-point formula | not found; elementary |
| T6 κ identity | elementary, very likely folklore in the theory of rank statistics |
| Conjectures A, B, C | not found |
| the new double sums as abstract objects | prior art exists: Manin's noncommutative modular symbols and multiple Dedekind symbols (section 11) |
| explicit double cotangent sums, their dimension table, their role in pattern counts | not found |

The search was a handful of web queries, not a specialist's review. T1 in particular is simple enough that it may
exist somewhere under another name.

## 7. Credits

| what | who |
|---|---|
| Dedekind sums, reciprocity, inversion formula | Dedekind, Rademacher, Meyer, Zolotarev |
| generalized sums s_ij | Apostol, Carlitz |
| s(a,n) = 0 criterion | Rademacher and Grosswald |
| limiting distribution of Dedekind sums | Vardi |
| Schensted shape of Sós permutations | Liechty and Petersen; Boyd and Steele |
| quasirandom and symmetric permutations | Cooper; Cooper and Petrarca |
| toric classes of permutations | the notion is in the literature on toric permutations (cited from memory) |
| T1 to T6, C1 to C4, the computations, Conjectures A to C | the finder (this AI run) |
| iterated modular symbols, non-commutative and multiple Dedekind symbols | Manin; later authors (section 11) |
| the benchmark, the brief, and the lessons that shaped the method | the author |

## 8. What remains open

- The eighth four-point class combination (section 13).
- Whether the carry calculus gives a reciprocity law for every double sum, and explicit forms of the weight-10 and weight-14 identities.
- A proof of the depth law (Conjecture F) and of the dictionary with iterated Eisenstein symbols (Conjecture E).
- Proofs of Conjectures B, C, D for all n.
- What B₄ is: a reciprocity law, its size in terms of the partial quotients of a/n, and whether it is a quantum
  modular form in a/n in the way s(a,n) is.
- Whether lengths 6, 7, … bring one new function each or a growing family, and whether these are the natural
  "multiple Dedekind sums".
- A limit law for N_123 + N_321 (it needs the joint behaviour of s² and S₂₂).
- The same questions for x ↦ ax + b and for prefixes (Sós permutations), where toric invariance is lost.

## 10. Round 2: a relation calculus, and the 1234 formula up to one identity

Code: `exact2.py`, `proofA.py`, `Jrel.py`, `Qcalc.py`, `Istar_check.py`, `twoloop.py`, `ntt_dims.py`, `which_ring.py`.

**Notation.** M_ij = Σ_{x≠0} h(x)^i g(x)^j (so M_11 = s, M_22 = S₂₂). C(t) = (1+ζ^t)/(1−ζ^t) = i·cot(πt/n) for
t ≢ 0, C(0) = 0, C′(t) = C(t/a); then ĥ = −C/2 and ĝ = −C′/2. A *three-site sum* is
S[φ₁,φ₂,φ₃] = Σ_{Ω_3} φ₁(z₁)φ₂(z₂)φ₃(z₃) with the φ_i monomials in h, g. A *two-loop sum* is
W = Σ_{t,u} (monomial in C, C′ at the three forms t, u, t−u).

### 10.1 The calculus (all exact, all n)

- Site side: (h₁+h₂+h₃)² = 1/4 on Ω_3 (L1), the same for g, symmetry under S₃, and the reduction rule when a site
  carries no weight.
- Frequency side: XY − YZ + ZX = 1 for X = C(t), Y = C(u), Z = C(t−u) with t, u, t−u ≢ 0 (the cotangent addition
  law), the same for C′, the signed S₃ symmetry, and explicit one-loop corrections on the degenerate lines.
- The two sides are Fourier images of each other. The script checks this: the two duality equations at bidegree
  (3,3) are consistent, and one is an identity.

Solving the linear systems (rational arithmetic, `exact2.py`, `proofA.py`):

- **Every three-site sum and every two-loop sum of weight ≤ 4 is a polynomial in the M_ij.** (Proved.)
- **At weight 6 everything is a polynomial in the M_ij plus a multiple of one sum,** which can be taken to be
  G′ = Σ_{Ω_3} F(z₁)h(z₂)²g(z₃)². (Proved.)

### 10.2 Lemma I* (not proved) and Theorem A′ (proved)

**Lemma I\* (proved in section 15).** G′ = M_11·M_22 − (n/6)·M_33 + ((n²−6n+4)/(24n))·(M_13 + M_31) − ((n−2)(n−4)/(96n))·M_11.

Equivalent form: with P = h² − 1/4 and Q = g² − 1/4 (so P̂(t) = csc²(πt/n)/(2n)),
Σ_x F(x)·[ (P∗Q)(x) − ⟨P,Q⟩ + (n/6)P(x)Q(x) − (P(x)+Q(x))/(6n) ] = 0.

Status: found by fitting on 12 moduli, verified exactly for **all 6852 coprime pairs with n ≤ 150**, and then proved for all coprime pairs in section 15
(`Istar_check.py`). Let E(a,n) be the left side minus the right side of Lemma I*.

**Theorem A′ (proved for all coprime a, n).**

N_1234 = 10n·M_11³ + (5n(n−3)/2)·M_11² + (25n²/2)·M_11M_22 + (5n²(n−10)/16)·M_22 + (5n(n²−10)/36)·(M_13+M_31)
 − (5(n⁴+27n³−88n²+24)/(288n))·M_11 − (n−1)(n−2)(n³−12n²+32n−120)/(2304n) + (15n²/2)·E(a,n).

*Proof (machine-assisted, `proofA.py`).* By T2 and T4, N_1234 = Σ_{Ω_5} ℓ₀(U)ℓ₀(V), a polynomial of bidegree (3,3)
in the site values. Each monomial is reduced by exact rules: (i) sites without weight are summed out with the
counts N_r(c); (ii) two sites that carry powers of h only (or of g only) are merged, using closed forms for
Σ_{z} h(z)^i h(c−z)^j that follow from L1; (iii) the one remaining four-site type, Σ_{Ω_4} F·F·h·g, is evaluated from
the identity U³ = U on Ω_4 applied to both colours; (iv) three-site sums are evaluated by 10.1. The result is the
stated expression. ∎

Checks: the formula with E = 0 matches brute force on all 686 coprime pairs with n < 48, and it is the formula of
Conjecture A rewritten in the M_ij. Also, the pipeline returns exactly 0 on five families of identities that must
vanish (for example Σ_{Ω_4}(U³−U)·g₁g₂g₃), and a separate three-loop system of 3084 relations (`Qcalc.py`) has no
inconsistent residual.

**Consequences.** Conjecture A ⇔ Lemma I* ⇔ "the third moment B₃ of the twisted Dedekind sum is a polynomial in
the M_ij". So the whole length-four chain count now rests on one explicit two-variable identity.

**What does not prove Lemma I\*.** In my implementation, none of the following determines G′: the two-loop
calculus with all relations up to weight 10; the winding identities on Ω_4; the identity
(h₁+h₂+h₃+h₄)·h(z₁+z₂) = ((h₁+h₂)² − (h₃+h₄)²)/2 and its consequences; a three-loop system with a partial-sum
site in both colours. This is a statement about these relation systems, not a proof of independence.

A third round added two more negative results. (i) A summation-by-parts identity that uses the unit shifts of the
lattice: with Φ = P∗Q (the Green's function of the product of the two second-difference operators), ε = 1/(2n),
R̃ = (h̃+ε)∗(g̃+ε), Υ = (h̃+ε)∗Q and h̃(x) = x/n − 1/2 including x = 0,
Σ_x Φ(h̃+ε)(g̃+ε) = (2/n)Σ_x R̃·Υ·(h̃+3ε) − R̃(−1)·Φ(0) + (1/n)Σ_x R̃·Φ.
It is true (checked exactly on six pairs), but after reduction it is identically satisfied by the calculus
(`greenproof.py`), so it gives no information about G′. (ii) The natural family
T(j,l) = Σ_x F(x)·(B̄_j(h)∗B̄_l(g))(x) is classical for (j,l) = (1,1), (1,3), (3,1), (1,5) and (2,2) (Lemma I* is
the case (2,2)), but not for (3,3), (4,4), (5,5), (2,4), (3,5) (`family.py`), so Lemma I* is not the first member
of an obvious Bernoulli family.

### 10.3 How many new double sums there are

Let V(i,k|j|l) = Σ_{t,u} C(t)^i C′(t)^k C(u)^j C′(t−u)^l. The leading terms of the calculus give an
**n-independent upper bound** on the number of two-loop sums of each weight that are new modulo the M_ij and
lower weights (`twoloop.py`); exact ranks for n = 4096 give the true number (`ntt_dims.py`, arithmetic mod
998244353, 2048 values of a).

| weight | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 |
|---|---|---|---|---|---|---|---|---|---|
| upper bound (all n) | 0 | 0 | 1 | 3 | 13 | 26 | 42 | 74 | 111 |
| true count, n = 4096 | 0 | 0 | 0 | 3 | 12 | 26 | 41 | 74 | not run |

- The bound is attained except at weights 6, 10, 14, where it is missed by exactly one. The missing one sits at
  the odd diagonal bidegrees (3,3), (5,5), (7,7). Lemma I* is the weight-6 instance.
- A smaller run (n = 281) had suggested the pattern 1, 0, 1, 1 for the misses, which is the sequence of dimensions
  of modular forms. The larger run shows 1, 0, 1, 0, 1, 0. **The modular-form reading was wrong** and is recorded
  here so it is not rediscovered.
- V(1,1|k|k) lies in the classical ring for every k ≤ 5 tested, while V(k,k|1|1) does not for k ≥ 3
  (`which_ring.py`, n = 2048).

**Conjecture D.** For every odd p ≥ 3 there is exactly one relation at bidegree (p,p) beyond the calculus, and
none at other bidegrees.

## 11. Round 4: the odd-diagonal identities, and prior art that reframes the new sums

Code: `diag.py` (exact ranks mod 998244353, n = 2048 and 4096).

**Which diagonal sums are classical modulo lower-weight ones.** Call a two-loop sum of weight w "classical modulo
lower" if it lies in the span of the classical ring of weight ≤ w and all two-loop sums of weight < w.

| bidegree | diagonal sums V(i,k\|j\|l) | their rank modulo lower | individually classical modulo lower |
|---|---|---|---|
| (3,3) | 4 | 0 | all four |
| (5,5) | 16 | 2 | V(1,1\|4\|4), V(3,3\|2\|2) |
| (7,7) | 36 | 5 | V(1,1\|6\|6) only |

V(1,1|k|k) is classical by the calculus for every k. So the identity beyond the calculus at weight 10 can be stated
as "V(3,3|2|2) is classical modulo lower"; in site language it is the three-site sum with weights B̄₃(h), B̄₃(g) and
an even mixed site of bidegree (2,2). At weight 14 the extra identity is not carried by any single V; it is a
combination. So the three identities found so far (weights 6, 10, 14) do not form an obvious one-parameter family.

**Prior art found in this round (it changes the novelty table).** The abstract objects behind the "new double sums"
already exist in the literature:

- Manin, *Iterated integrals of modular forms and noncommutative modular symbols* (2005): iterated integrals of
  cusp forms and Eisenstein series, times powers of z, along geodesics between cusps, with shuffle relations.
- Manin, *Non-commutative generalized Dedekind symbols* (2013): Dedekind-type symbols built from iterated period
  integrals; their reciprocity functions are non-commutative 1-cocycles of PSL(2,Z).
- *Multiple Dedekind symbols* (arXiv 2010.14118): shuffled multiple Dedekind symbols and multiple reciprocity
  functions from regularized iterated integrals.
- Brown's multiple modular values, and work on depth-two Eichler integrals (Magnusson and Raum; Ahlbäck, Magnusson
  and Raum).

I did not find the explicit finite double cotangent sums W, the dimension table of section 10.3, or any link to
permutation patterns in those sources, but I only read search summaries, not the papers.

**Conjecture E (the dictionary).** The two-loop sums of this report are the finite parts at the cusp a/n of
depth-two iterated integrals of Eisenstein series (Manin's noncommutative modular symbols); the relation calculus
of section 10.1 is the image of the shuffle relations together with the two- and three-term (Manin) relations; and
pattern counts of length k are polynomials in iterated Eisenstein symbols of bounded depth, with depth 1 sufficing
exactly for k ≤ 4.

Evidence: the one-loop case is classical (generalized Dedekind sums are Eichler integrals of Eisenstein series);
the three linear forms t, u, t−u are what a product of two Lambert series produces under iterated integration; the
S₃ symmetry and three-term relation match the modular-symbol relations; Lemma I* contains the product M_11·M_22
that a shuffle of the weight-2 and weight-4 symbols would give. Not done: a numerical identification of one W with
one regularized double Eisenstein integral. Until that is done this is a conjecture.

**What this means for Lemma I\*.** If Conjecture E holds, Lemma I* says that the antisymmetric double symbol of
(E₂, z·E₄) at a/n is classical. That would be a statement the formal relations cannot see but the theory of modular
forms might (for example through the special role of E₂), which would explain why five relation systems failed.

## 12. Round 5: the depth law

Code: `k5all.py`, `chains67.py` (exact ranks mod 998244353). "Depth 1" means the classical ring of generalized
Dedekind sums. "Depth ≤ 2" means the algebra generated by that ring and the two-loop sums V of section 10.3
(products included), in weight ≤ 2k−2.

**Prior art, read this time.** Jin, Tian and Zhou, *Multiple Dedekind symbols* (2020), define D(p,q) from
regularized iterated integrals of modular forms, Eisenstein series included, with shuffle relations at fixed (p,q)
and a multiple reciprocity law between arguments; their depth-two Eisenstein formula keeps an infinite double
series and they state no reduction to depth one. Manin (2013) treats cusp forms and cocycles only. Neither
mentions permutations or lattice points. (Read by a sub-agent from the arXiv and ar5iv pages; the later sections
of the 2020 paper came through as a summary, so their formulas should be checked against the PDF before citing.)

**Results (n = 128 and n = 256 for all patterns, with identical outcomes; n = 1024 for chains).**

| length k | weight bound 2k−2 | all patterns / chain count | depth 1? | depth ≤ 2? |
|---|---|---|---|---|
| 4 | 6 | chain | yes | yes |
| 5 | 8 | all 120 patterns | none of the 120 | all 120 |
| 5 | 8 | chain | no | yes |
| 6 | 10 | chain | no | yes |
| 7 | 12 | chain | no | **no** |

- For k = 5 the 120 counts also satisfy toric invariance (T1) exactly, and their counts sum to C(127,5).
- "No" answers are proofs of non-membership in the stated span for that n (full column rank mod p).
  "Yes" answers are exact modulo the prime.

**Pre-registered held-out test.** Four predictions for the untouched modulus n = 2048 were frozen in
`predictions2.txt` (SHA-256 `6cae3811ef764d13b1eafdb4a6e069ced5058d90cfcddb677d71b856aef4d3d2`): N_1234 classical;
N_12345 and N_123456 not classical but of depth ≤ 2; N_1234567 not of depth ≤ 2. All four held (`heldout2.py`,
500 values of a).

**Conjecture F (depth law).** The chain count N_{12…k}(a,n) lies in the algebra generated by iterated
Eisenstein-type sums of depth ≤ ⌊(k−1)/2⌋ and in no smaller depth. So lengths 3 and 4 are classical, lengths 5 and
6 need exactly double sums, lengths 7 and 8 need triple sums, and so on.

The heuristic reason is T5: a chain of length 2m−1 is an m-fold cyclic sum of the one-point function A, and A
differs from a classical polynomial by the shifted Dedekind–Rademacher sum R, which has depth one.

## 13. Round 6: all four-point patterns, up to one combination

Code: `allk4.py`, `allk4_check.py`.

**Winding counts.** For w₁, w₂ ∈ {1,…,4} let c(w₁,w₂) be the number of 5-tuples in Ω_5 with x-winding w₁ and
y-winding w₂; by T4 it is a necklace sum of bidegree (3,3), which the pipeline of section 10.2 evaluates for all n.
A 5-tuple whose partial sums are distinct is a 4-subset of P with a visiting order, and the windings of a visiting
order depend only on the toric class. A 5-tuple with a repeated partial sum is a step pair (z,−z) attached to a
triple, and there are 5(n−2)·c₃(w₁−1,w₂−1) of them, where c₃ counts triples in Ω_3 by winding. Hence

c(w₁,w₂) − 5(n−2)·c₃(w₁−1,w₂−1) = Σ_classes W_class(w₁,w₂) · #(4-subsets in the class),

with W an explicit 16×8 integer table of rank 6. (Checked by brute force.)

**Two more families of exact equations.** (i) Lifting from the proved three-point formulas (rank 3, averaged over
each toric class, which T1 permits). (ii) Position-refined pair counts
Σ_σ [σ_i < σ_j]·N_σ = Σ over increasing pairs of a product of binomials in the three x-gaps, a three-site sum of
bidegree (3,1), hence classical by section 10.1.

**Theorem B′ (proved for all coprime a, n).** The eight toric class counts of four-point patterns satisfy 25
explicit linear equations whose right sides are polynomials in the M_ij plus multiples of the defect E of
Lemma I*. The system has rank 7. In particular seven independent combinations of the eight class counts are
classical up to E. The defect enters the winding counts only through
(15n²/2)·(1,−3,3,−1)_{w₁}·(1,−3,3,−1)_{w₂}·E.

Check: all 25 equations hold with E = 0 on all 190 coprime pairs with n < 26.

**What is not reached.** One combination of the eight class counts, the direction (0, 1, −2, 1, −2, 1, 1, 0) in
the class order 1234, [1243], [1342], [1432], [2143], 2413, 3142, 4321, is invisible to winding counts, liftings
and one-gap refinements. It needs sums with two partial-sum sites (a tetrahedral configuration). Numerically it is
classical too (Conjecture B).

**What the calculus is missing (a plan for Lemma I\*).** Every relation used so far compares one coordinate at
different points. None uses the relation between the coordinates of a single point. On the group Z_n × Z_a, with
x = ay + nz, the three cotangents C(πy/n), C(πz/a), C(πx/(an)) satisfy the same three-term law at each point,
and summing over the fibres turns x-sums into Dedekind-type sums for (a,n) and for (n,a). This is the mechanism
behind Dedekind reciprocity. A three-colour version of the calculus should therefore give a reciprocity law for
the defect, E(a,n) = λ·E(n,a), and Euclid's algorithm would then force E = 0. This has not been built; the
bookkeeping of degenerate strata is substantial.

## 14. Round 7: reciprocity at leading order, and one unconditional case of Lemma I*

Code: `three_colour.py`.

**Three-colour calculus.** On G = Z_n × Z_a put x = ay + nz and X = C(πx/(an)), Y = C(πy/n), Z = C(πz/a).
At every point with y ≢ 0 and z ≢ 0: X·(Y+Z) = Y·Z + 1 (the addition law, because x/(an) = y/n + z/a).
Summing X-monomials over the fibres of G → Z_n gives sums for the pair (a,n); over the fibres of G → Z_a, sums for
(n,a). Because y and z are independent coordinates, any two-loop monomial whose X-part sits on a single form
separates into classical one-loop sums.

**Leading-order result (linear algebra mod 1000003 on all monomials of weight ≤ 6 in the nine variables).**
With the site relations for each colour, the point relation at each form, the signed S₃ symmetry, and the two
reducibility rules above:

| weight | monomials | dimension of the quotient |
|---|---|---|
| 2 | 45 | 0 |
| 4 | 495 | 0 |
| 6 | 3003 | 1 |

and in weight 6 the class of the (X,Y) generator equals minus the class of the (X,Z) generator. In words: to
leading order, **the unexplained weight-6 sum for (a,n) plus the same sum for (n,a) is classical.** This is a
reciprocity law for the defect of Lemma I*, of the same shape as Dedekind reciprocity, and it is exactly the input
that the two-colour calculus cannot produce.

What is missing for a proof: the exact lower-order terms. They involve sums over the degenerate fibres y ≡ 0 and
z ≡ 0, which are two-loop sums with real shifts inside one fibre. If the exact relation reads
α·E(a,n) + β·E(n,a) = 0, then E(a+n,n) = E(a,n) and Euclid's algorithm give E ≡ 0, because E(·,1) = 0.

**Proposition (unconditional).** If a² ≡ −1 (mod n) then E(a,n) = 0, so Lemma I* and the explicit formula for
N_1234 hold for all such pairs.

*Proof.* E is odd under a ↦ −a (both sides of Lemma I* change sign when g ↦ −g) and invariant under a ↦ a⁻¹ (both
sides are symmetric in h and g). If a⁻¹ ≡ −a then E(a) = E(a⁻¹) = E(−a) = −E(a). ∎

## 15. Round 8: proof of Lemma I* by an exact reciprocity law

Code: `recip/core.py`, `recip/targets.py`, `recip/solve.py`, `recip/certify.py`, `recip/verify_proof.py`.

**Theorem R (reciprocity for the defect).** For all coprime positive integers a, n:
**n·E(a,n) + a·E(n,a) = 0**, where E(n,a) is the defect of Lemma I* for the multiplier n modulo a.

**Corollary (Lemma I\* holds for all coprime a, n).** E(a,n) depends only on a mod n and E(·,1) = 0. For
1 ≤ a < n, Theorem R gives E(a,n) = −(a/n)·E(n mod a, a), and the modulus has dropped from n to a. Induction on the
modulus (Euclid's algorithm) gives E ≡ 0. ∎

Consequently **Theorem A′ and Theorem B′ hold with E = 0**: the explicit formula for N_1234 of section 10.2 is a
theorem for every n, seven of the eight four-point class combinations are explicit classical expressions, the
third moment B₃ of the twisted Dedekind sum is classical, and every two-loop sum of weight 6 is classical (so the
entry "true count 0" at weight 6 in section 10.3 is now proved for all n, not only for n = 4096).

### The carry calculus

Work on G = [0,n) × [0,a) with Ỹ = y/n − 1/2, Z̃ = z/a − 1/2 (no special value at 0) and the staircase
δ(y,z) = [ay + nz ≥ an]. The classical objects are the one-point sums O[u,v] = Σ_G δ·Ỹ^u Z̃^v.

- **(C1) Lifting.** Σ_z δ(y,z) = ⌊ay/n⌋ =: K(y), so ((ay/n)) = aỸ + (a−1)/2 − K(y) for y ≠ 0, and
  K^k = Σ_z δ(y,z)·[(a−z)^k − (a−z−1)^k]. Hence every M_ij(a,n) is a combination of the O[u,v] with coefficients
  polynomial in a, n, 1/a, 1/n; by the symmetry (y,n) ↔ (z,a) the same holds for M_ij(n,a). Dedekind sums of
  (a,n) and of (n,a) are thus two readings of the same objects.
- **(C2) Carry identity.** For p₁, p₂ ∈ G and q = p₁ + p₂, let c_Y, c_Z, c_X be the carries of the additions in
  Z_n, Z_a and Z_{an} (x = ay + nz). Since x/(an) = y/n + z/a, tilde-additivity gives
  c_X = c_Y + c_Z + δ(q) − δ(p₁) − δ(p₂), and c_X ∈ {0,1}. Expanding c_X(c_X − 1) = 0:
  δ(q)(δ(p₁)+δ(p₂)) = c_Y c_Z + δ(p₁) + δ(p₂) + δ(p₁)δ(p₂) + (c_Y + c_Z)(δ(q) − δ(p₁) − δ(p₂)).
  This holds for every pair of points, with no exceptional cases.
- **(C3) Monotone staircase.** If δ(p′) = 1 and p > p′ in both coordinates then δ(p) = 1. So a two-point sum
  ordered in both coordinates is a one-point sum.
- **(C4) Swap.** Exchanging the two points turns [y′ < y] into 1 − [y′ < y] − [y = y′].

The unknowns are the two-point sums with one order condition,
TY[i,j,k,l] = Σ δ(p)δ(p′)[y′<y]·Ỹ^iỸ′^jZ̃^kZ̃′^l and TZ (with [z′<z]). Multiplying (C2) by every monomial of degree ≤ 4
and adding (C3), (C4) gives 350 exact linear relations in 210 unknowns, with right sides in the O[u,v]
(all sums over one modulus are evaluated in closed form). Solving them leaves exactly one free unknown,
Γ = TY[0,1,1,1], and 157 relations among the O[u,v] alone.

**Result of the reduction.** E(a,n) = −4a·Γ + c₁ and E(n,a) = 4n·Γ + c₂, with c₁, c₂ explicit polynomials in
the O[u,v]. Then n·c₁ + a·c₂ vanishes identically after substituting two identities that the same system
produces: O[1,0] + O[0,1] = (a−1)(n−1)(2an−a−n−1)/(12an), which is Dedekind's reciprocity law in this language,
and its weight-3 analogue. (Even-weight O[u,v] are elementary by the reflection (y,z) ↦ (n−y, a−z).) ∎

**Checks.** Every type of relation was verified by brute force on (a,n) = (3,5), (5,4), (4,7). The symbolic
expressions for G′ and the M_ij were verified against their definitions on five pairs. Independently of the
symbolic simplification, c₁ = 4a·Γ and c₂ = −4n·Γ were confirmed by brute-force evaluation of Γ on 11 pairs,
including pairs with a > n; so were the two classical identities. The proof is computer-assisted: the linear
algebra and the closed-form summations are done by sympy in exact arithmetic.

**Why five earlier attempts failed.** They used only the addition law within one modulus. The lemma is a
consequence of the interaction of the two moduli, exactly as Dedekind reciprocity is. The same explains the
"one extra relation at each odd diagonal bidegree" of section 10.3: such a relation is what a homogeneous
reciprocity law plus Euclid's algorithm forces.

## 9. Honest ladder placement

**Rung 3.** Proved, for every modulus: a symmetry theorem (T1), the winding formula (T2), closed formulas for all
three-point patterns (T3), a closed formula for N_1234 and for seven of the eight four-point class combinations
(sections 10, 13, 15), and an exact reciprocity law for a double Dedekind-type sum with a new method of proof
(section 15). Conjectured with exact evidence and two passed pre-registered tests: the depth law (lengths 5 to 7)
and the identification with iterated Eisenstein symbols. This is a complete, new, non-trivial piece of mathematics
connecting permutation patterns with Dedekind sums and their iterated versions, of the kind a good journal in
combinatorics or number theory publishes.

**Caveats a judge should weigh.** The proof of Lemma I* is computer-assisted (exact symbolic linear algebra, with
independent numeric checks of the non-trivial intermediate identities). The literature check on T1 to T3 was a
handful of searches. One of the eight four-point class combinations is still only numerical. The depth law and
the dictionary are conjectures.

**Not rung 4.** Nothing here reorganizes a field. The most that can be said in that direction is that the carry
calculus is a reusable technique: it proves a reciprocity law for a depth-two sum by pure linear algebra, and it
explains where the relations missed by the addition-law calculus come from. Whether it extends to a general
reciprocity theorem for iterated Dedekind symbols, and whether specialists would find that new, is open.
